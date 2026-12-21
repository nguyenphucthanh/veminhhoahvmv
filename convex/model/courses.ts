import { ConvexError, type ObjectType } from "convex/values";
import { courseFields } from "../schema";

export const TITLE_MAX_LENGTH = 200;
const DETAILS_MAX_LENGTH = 100_000;
const TIMETABLE_MAX_SLOTS = 20;

function isDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

const isTime = (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

export function validateCourse(course: ObjectType<typeof courseFields>) {
  const title = course.title.trim();
  if (!title) throw new ConvexError("Vui lòng nhập tên khóa học.");
  if (title.length > TITLE_MAX_LENGTH) {
    throw new ConvexError(`Tên khóa học tối đa ${TITLE_MAX_LENGTH} ký tự.`);
  }
  if (course.details.length > DETAILS_MAX_LENGTH) {
    throw new ConvexError("Nội dung chi tiết quá dài.");
  }
  if (!isDate(course.startDate) || !isDate(course.endDate)) {
    throw new ConvexError("Vui lòng chọn ngày bắt đầu và ngày kết thúc.");
  }
  if (course.endDate < course.startDate) {
    throw new ConvexError("Ngày kết thúc không được trước ngày bắt đầu.");
  }
  if (course.timetable.length > TIMETABLE_MAX_SLOTS) {
    throw new ConvexError(`Thời khóa biểu tối đa ${TIMETABLE_MAX_SLOTS} buổi.`);
  }
  for (const slot of course.timetable) {
    if (
      !Number.isInteger(slot.weekday) ||
      slot.weekday < 0 ||
      slot.weekday > 6 ||
      !isTime(slot.startTime) ||
      !isTime(slot.endTime)
    ) {
      throw new ConvexError("Vui lòng nhập đầy đủ thời khóa biểu.");
    }
    if (slot.endTime <= slot.startTime) {
      throw new ConvexError("Giờ kết thúc phải sau giờ bắt đầu.");
    }
  }
  return { ...course, title };
}
