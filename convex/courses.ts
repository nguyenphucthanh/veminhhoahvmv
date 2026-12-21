import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin } from "./model/admin";
import { TITLE_MAX_LENGTH, validateCourse } from "./model/courses";
import { courseFields } from "./schema";

const NOT_FOUND = "Không tìm thấy khóa học.";

export const list = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    return await ctx.db
      .query("courses")
      .order("desc")
      .paginate(args.paginationOpts);
  },
});

export const get = query({
  // A plain string, so a mistyped URL shows "not found" instead of an error.
  args: { id: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const id = ctx.db.normalizeId("courses", args.id);
    return id === null ? null : await ctx.db.get("courses", id);
  },
});

export const create = mutation({
  args: courseFields,
  returns: v.id("courses"),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    return await ctx.db.insert("courses", validateCourse(args));
  },
});

export const update = mutation({
  args: { id: v.id("courses"), ...courseFields },
  returns: v.null(),
  handler: async (ctx, { id, ...course }) => {
    await requireAdmin(ctx);
    if ((await ctx.db.get("courses", id)) === null) {
      throw new ConvexError(NOT_FOUND);
    }
    await ctx.db.replace("courses", id, validateCourse(course));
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
    const { title, details, startDate, endDate, timetable } = course;
    const suffix = " (bản sao)";
    return await ctx.db.insert("courses", {
      title: title.slice(0, TITLE_MAX_LENGTH - suffix.length) + suffix,
      details,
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
    if ((await ctx.db.get("courses", args.id)) !== null) {
      await ctx.db.delete("courses", args.id);
    }
    return null;
  },
});
