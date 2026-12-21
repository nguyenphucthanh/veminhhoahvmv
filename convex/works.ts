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
import { validateWork } from "./model/works";
import { workFields } from "./schema";

type WorkImage = Doc<"works">["images"][number];

const fileIds = (images: WorkImage[]) =>
  images.flatMap((image) => [image.imageId, image.thumbnailId]);

// Only compressed images may be attached to a work.
async function checkImages(ctx: MutationCtx, images: WorkImage[]) {
  for (const id of fileIds(images)) {
    const file = await ctx.db.system.get("_storage", id);
    if (file?.contentType !== "image/webp") {
      throw new ConvexError("Ảnh không hợp lệ.");
    }
  }
}

async function deleteFiles(ctx: MutationCtx, ids: Id<"_storage">[]) {
  for (const id of ids) await ctx.storage.delete(id);
}

async function withUrls(ctx: QueryCtx, image: WorkImage) {
  return {
    ...image,
    url: await ctx.storage.getUrl(image.imageId),
    thumbnailUrl: await ctx.storage.getUrl(image.thumbnailId),
  };
}

// What list pages need: the cover, not every image.
async function toSummary(ctx: QueryCtx, work: Doc<"works">) {
  const [cover] = work.images;
  return {
    _id: work._id,
    title: work.title,
    authorName: work.authorName,
    imageCount: work.images.length,
    cover: {
      url: await ctx.storage.getUrl(cover.thumbnailId),
      width: cover.width,
      height: cover.height,
    },
  };
}

async function paginateSummaries(
  ctx: QueryCtx,
  paginationOpts: (typeof paginationOptsValidator)["type"],
) {
  const result = await ctx.db
    .query("works")
    .order("desc")
    .paginate(paginationOpts);
  return {
    ...result,
    page: await Promise.all(result.page.map((work) => toSummary(ctx, work))),
  };
}

// Indexes cannot cover array elements, so this scans; the table stays small.
export const isImageUsed = internalQuery({
  args: { imageId: v.id("_storage") },
  returns: v.boolean(),
  handler: async (ctx, args) => {
    for await (const work of ctx.db.query("works")) {
      if (fileIds(work.images).includes(args.imageId)) return true;
    }
    return false;
  },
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
    return await paginateSummaries(ctx, args.paginationOpts);
  },
});

// Public: no sign-in required.
export const listPublic = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) =>
    await paginateSummaries(ctx, args.paginationOpts),
});

async function findWork(ctx: QueryCtx, rawId: string) {
  const id = ctx.db.normalizeId("works", rawId);
  const work = id === null ? null : await ctx.db.get("works", id);
  if (work === null) return null;
  return {
    ...work,
    images: await Promise.all(work.images.map((image) => withUrls(ctx, image))),
  };
}

// Public: no sign-in required.
export const getPublic = query({
  args: { id: v.string() },
  handler: async (ctx, args) => {
    const work = await findWork(ctx, args.id);
    if (work === null) return null;
    const { title, authorName, images } = work;
    return { title, authorName, images };
  },
});

export const get = query({
  // A plain string, so a mistyped URL shows "not found" instead of an error.
  args: { id: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    return await findWork(ctx, args.id);
  },
});

export const create = mutation({
  args: workFields,
  returns: v.id("works"),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const work = validateWork(args);
    await checkImages(ctx, work.images);
    return await ctx.db.insert("works", work);
  },
});

export const update = mutation({
  args: { id: v.id("works"), ...workFields },
  returns: v.null(),
  handler: async (ctx, { id, ...args }) => {
    await requireAdmin(ctx);
    const previous = await ctx.db.get("works", id);
    if (previous === null) throw new ConvexError("Không tìm thấy tác phẩm.");
    const work = validateWork(args);
    await checkImages(ctx, work.images);
    await ctx.db.replace("works", id, work);
    const kept = new Set(fileIds(work.images));
    await deleteFiles(
      ctx,
      fileIds(previous.images).filter((fileId) => !kept.has(fileId)),
    );
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("works") },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const work = await ctx.db.get("works", args.id);
    if (work !== null) {
      await ctx.db.delete("works", args.id);
      await deleteFiles(ctx, fileIds(work.images));
    }
    return null;
  },
});
