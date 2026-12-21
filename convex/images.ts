"use node";

import { ConvexError, v } from "convex/values";
import sharp from "sharp";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { action } from "./_generated/server";
import { requireAdmin } from "./model/admin";

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
const MAX_EDGE = 1600;

// Replaces a freshly uploaded file with a compressed WebP copy.
export const compress = action({
  args: { storageId: v.id("_storage") },
  returns: v.id("_storage"),
  handler: async (ctx, args): Promise<Id<"_storage">> => {
    await requireAdmin(ctx);
    // Never delete an image that a course already uses.
    if (
      await ctx.runQuery(internal.courses.isImageUsed, {
        imageId: args.storageId,
      })
    ) {
      throw new ConvexError("Ảnh này đang được sử dụng.");
    }
    const original = await ctx.storage.get(args.storageId);
    if (original === null) throw new ConvexError("Không tìm thấy ảnh.");
    try {
      if (original.size > MAX_UPLOAD_BYTES) {
        throw new ConvexError("Ảnh tối đa 20 MB.");
      }
      let output: Buffer;
      try {
        output = await sharp(Buffer.from(await original.arrayBuffer()))
          // Apply the camera orientation before metadata is stripped.
          .rotate()
          .resize({
            width: MAX_EDGE,
            height: MAX_EDGE,
            fit: "inside",
            withoutEnlargement: true,
          })
          .webp({ quality: 80 })
          .toBuffer();
      } catch {
        throw new ConvexError("Không đọc được ảnh. Hãy dùng JPG, PNG, WebP.");
      }
      return await ctx.storage.store(
        new Blob([new Uint8Array(output)], { type: "image/webp" }),
      );
    } finally {
      await ctx.storage.delete(args.storageId);
    }
  },
});
