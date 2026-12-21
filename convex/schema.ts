import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const courseFields = {
  title: v.string(),
  // Tiptap document serialized as JSON.
  details: v.string(),
  // Featured image, compressed to WebP by `images.compress`.
  imageId: v.optional(v.id("_storage")),
  // Calendar dates as "YYYY-MM-DD", so time zones cannot shift the day.
  startDate: v.string(),
  endDate: v.string(),
  // Weekly slots. weekday: 0 = Sunday ... 6 = Saturday. Times as "HH:mm".
  timetable: v.array(
    v.object({
      weekday: v.number(),
      startTime: v.string(),
      endTime: v.string(),
    }),
  ),
};

export default defineSchema({
  numbers: defineTable({
    value: v.number(),
  }),
  courses: defineTable(courseFields)
    .index("by_imageId", ["imageId"])
    .index("by_endDate", ["endDate"]),
});
