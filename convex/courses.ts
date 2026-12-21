import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import {
  internalQuery,
  mutation,
  type MutationCtx,
  query,
  type QueryCtx,
} from "./_generated/server";
import { requireAdmin } from "./model/admin";
import { TITLE_MAX_LENGTH, validateCourse } from "./model/courses";
import { courseFields } from "./schema";

const NOT_FOUND = "Không tìm thấy khóa học.";

async function withImageUrl(ctx: QueryCtx, course: Doc<"courses">) {
  const imageUrl = course.imageId
    ? await ctx.storage.getUrl(course.imageId)
    : null;
  return { ...course, imageUrl };
}

// Only compressed images may be attached to a course.
async function checkImage(ctx: MutationCtx, imageId?: Id<"_storage">) {
  if (imageId === undefined) return;
  const file = await ctx.db.system.get("_storage", imageId);
  if (file?.contentType !== "image/webp") {
    throw new ConvexError("Ảnh không hợp lệ.");
  }
}

async function findByImage(ctx: QueryCtx, imageId: Id<"_storage">) {
  return await ctx.db
    .query("courses")
    .withIndex("by_imageId", (q) => q.eq("imageId", imageId))
    .first();
}

// Cloned courses share a file, so delete it only when no course uses it.
async function deleteUnusedImage(ctx: MutationCtx, imageId?: Id<"_storage">) {
  if (imageId && (await findByImage(ctx, imageId)) === null) {
    await ctx.storage.delete(imageId);
  }
}

export const isImageUsed = internalQuery({
  args: { imageId: v.id("_storage") },
  returns: v.boolean(),
  handler: async (ctx, args) => (await findByImage(ctx, args.imageId)) !== null,
});

export const generateUploadUrl = mutation({
  args: {},
  returns: v.string(),
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

export const list = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const result = await ctx.db
      .query("courses")
      .order("desc")
      .paginate(args.paginationOpts);
    return {
      ...result,
      page: await Promise.all(
        result.page.map((course) => withImageUrl(ctx, course)),
      ),
    };
  },
});

const PUBLIC_LIMIT = 6;
const SCAN_LIMIT = 100;

// Public: no sign-in required, so return only what the page shows.
export const listPublic = query({
  // Passed in, because a query must not read the clock.
  args: { today: v.string() },
  handler: async (ctx, args) => {
    const current = await ctx.db
      .query("courses")
      .withIndex("by_endDate", (q) => q.gte("endDate", args.today))
      .take(SCAN_LIMIT);
    const past = await ctx.db
      .query("courses")
      .withIndex("by_endDate", (q) => q.lt("endDate", args.today))
      .order("desc")
      .take(SCAN_LIMIT);

    // Current and upcoming: soonest first. Past: newest first.
    const shownCurrent = current
      .sort((a, b) => a.startDate.localeCompare(b.startDate))
      .slice(0, PUBLIC_LIMIT);
    const shownPast = past
      .sort((a, b) => b.startDate.localeCompare(a.startDate))
      .slice(0, PUBLIC_LIMIT - shownCurrent.length);

    const toPublic = async (course: Doc<"courses">) => {
      const { _id, title, startDate, endDate, timetable, imageUrl } =
        await withImageUrl(ctx, course);
      return { _id, title, startDate, endDate, timetable, imageUrl };
    };
    return {
      current: await Promise.all(shownCurrent.map(toPublic)),
      past: await Promise.all(shownPast.map(toPublic)),
    };
  },
});

// Public: no sign-in required.
export const getPublic = query({
  args: { id: v.string() },
  handler: async (ctx, args) => {
    const id = ctx.db.normalizeId("courses", args.id);
    const course = id === null ? null : await ctx.db.get("courses", id);
    if (course === null) return null;
    const { title, details, startDate, endDate, timetable, imageUrl } =
      await withImageUrl(ctx, course);
    return { title, details, startDate, endDate, timetable, imageUrl };
  },
});

export const get = query({
  // A plain string, so a mistyped URL shows "not found" instead of an error.
  args: { id: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const id = ctx.db.normalizeId("courses", args.id);
    const course = id === null ? null : await ctx.db.get("courses", id);
    return course === null ? null : await withImageUrl(ctx, course);
  },
});

export const create = mutation({
  args: courseFields,
  returns: v.id("courses"),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    await checkImage(ctx, args.imageId);
    return await ctx.db.insert("courses", validateCourse(args));
  },
});

export const update = mutation({
  args: { id: v.id("courses"), ...courseFields },
  returns: v.null(),
  handler: async (ctx, { id, ...course }) => {
    await requireAdmin(ctx);
    const previous = await ctx.db.get("courses", id);
    if (previous === null) throw new ConvexError(NOT_FOUND);
    await checkImage(ctx, course.imageId);
    await ctx.db.replace("courses", id, validateCourse(course));
    if (previous.imageId !== course.imageId) {
      await deleteUnusedImage(ctx, previous.imageId);
    }
    return null;
  },
});

export const duplicate = mutation({
  args: { id: v.id("courses") },
  returns: v.id("courses"),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const course = await ctx.db.get("courses", args.id);
    if (course === null) throw new ConvexError(NOT_FOUND);
    const { title, details, imageId, startDate, endDate, timetable } = course;
    const suffix = " (bản sao)";
    return await ctx.db.insert("courses", {
      title: title.slice(0, TITLE_MAX_LENGTH - suffix.length) + suffix,
      details,
      imageId,
      startDate,
      endDate,
      timetable,
    });
  },
});

export const remove = mutation({
  args: { id: v.id("courses") },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const course = await ctx.db.get("courses", args.id);
    if (course !== null) {
      await ctx.db.delete("courses", args.id);
      await deleteUnusedImage(ctx, course.imageId);
    }
    return null;
  },
});
