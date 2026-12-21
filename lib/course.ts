import { ConvexError } from "convex/values";
import { format, parse } from "date-fns";

// Monday first, as Vietnamese calendars do.
export const WEEKDAYS = [
  { value: 1, label: "Thứ Hai" },
  { value: 2, label: "Thứ Ba" },
  { value: 3, label: "Thứ Tư" },
  { value: 4, label: "Thứ Năm" },
  { value: 5, label: "Thứ Sáu" },
  { value: 6, label: "Thứ Bảy" },
  { value: 0, label: "Chủ Nhật" },
];

export const weekdayLabel = (weekday: number) =>
  WEEKDAYS.find((day) => day.value === weekday)?.label ?? "";

export const toDate = (value: string) => parse(value, "yyyy-MM-dd", new Date());

export const toDateString = (date: Date) => format(date, "yyyy-MM-dd");

export const formatDate = (value: string) =>
  format(toDate(value), "dd/MM/yyyy");

export const errorMessage = (error: unknown) =>
  error instanceof ConvexError && typeof error.data === "string"
    ? error.data
    : "Có lỗi xảy ra. Vui lòng thử lại.";
