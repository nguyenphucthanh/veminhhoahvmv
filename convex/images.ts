"use node";

import { ConvexError, type Infer, v } from "convex/values";
import sharp from "sharp";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { action, type ActionCtx } from "./_generated/server";
import { requireAdmin } from "./model/admin";
import { workFields } from "./schema";

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
const MAX_EDGE = 1600;
const THUMBNAIL_WIDTH = 640;

// Hands a freshly uploaded file to `convert`, then deletes it.
async function withUpload<T>(
  ctx: ActionCtx,
  storageId: Id<"_storage">,
  convert: (input: Buffer) => Promise<T>,
): Promise<T> {
  await requireAdmin(ctx);
  // Never delete an image that a course or work already uses.
  const used: boolean[] = await Promise.all([
    ctx.runQuery(internal.courses.isImageUsed, { imageId: storageId }),
    ctx.runQuery(internal.works.isImageUsed, { imageId: storageId }),
  ]);
  if (used.includes(true)) throw new ConvexError("Ảnh này đang được sử dụng.");

  const original = await ctx.storage.get(storageId);
  if (original === null) throw new ConvexError("Không tìm thấy ảnh.");
  try {
    if (original.size > MAX_UPLOAD_BYTES) {
      throw new ConvexError("Ảnh tối đa 20 MB.");
    }
    return await convert(Buffer.from(await original.arrayBuffer()));
  } finally {
    await ctx.storage.delete(storageId);
  }
}

async function toWebp(input: Buffer, width: number, height?: number) {
  try {
    return await sharp(input)
      // Apply the camera orientation before metadata is stripped.
      .rotate()
      .resize({ width, height, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new ConvexError("Không đọc được ảnh. Hãy dùng JPG, PNG, WebP.");
  }
}

const storeWebp = (ctx: ActionCtx, data: Buffer) =>
  ctx.storage.store(new Blob([new Uint8Array(data)], { type: "image/webp" }));

// Replaces a freshly uploaded file with a compressed WebP copy.
export const compress = action({
  args: { storageId: v.id("_storage") },
  returns: v.id("_storage"),
  handler: async (ctx, args): Promise<Id<"_storage">> =>
    await withUpload(ctx, args.storageId, async (input) => {
      const { data } = await toWebp(input, MAX_EDGE, MAX_EDGE);
      return await storeWebp(ctx, data);
    }),
});

// Like `compress`, plus a thumbnail for the gallery grid and the image size.
export const compressWork = action({
  args: { storageId: v.id("_storage") },
  returns: workFields.images.element,
  handler: async (
    ctx,
    args,
  ): Promise<Infer<typeof workFields.images.element>> =>
    await withUpload(ctx, args.storageId, async (input) => {
      const full = await toWebp(input, MAX_EDGE, MAX_EDGE);
      const thumbnail = await toWebp(full.data, THUMBNAIL_WIDTH);
      return {
        imageId: await storeWebp(ctx, full.data),
        thumbnailId: await storeWebp(ctx, thumbnail.data),
        width: full.info.width,
        height: full.info.height,
      };
    }),
});
