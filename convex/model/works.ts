import { ConvexError, type ObjectType } from "convex/values";
import { workFields } from "../schema";

const TITLE_MAX_LENGTH = 200;
const AUTHOR_MAX_LENGTH = 100;
export const IMAGES_MAX = 30;

export function validateWork(work: ObjectType<typeof workFields>) {
  const title = work.title.trim();
  const authorName = work.authorName.trim();
  if (!title) throw new ConvexError("Vui lòng nhập tên tác phẩm.");
  if (title.length > TITLE_MAX_LENGTH) {
    throw new ConvexError(`Tên tác phẩm tối đa ${TITLE_MAX_LENGTH} ký tự.`);
  }
  if (!authorName) throw new ConvexError("Vui lòng nhập tên tác giả.");
  if (authorName.length > AUTHOR_MAX_LENGTH) {
    throw new ConvexError(`Tên tác giả tối đa ${AUTHOR_MAX_LENGTH} ký tự.`);
  }
  if (work.images.length === 0) {
    throw new ConvexError("Vui lòng thêm ít nhất một ảnh.");
  }
  if (work.images.length > IMAGES_MAX) {
    throw new ConvexError(`Mỗi tác phẩm tối đa ${IMAGES_MAX} ảnh.`);
  }
  const isSize = (value: number) => Number.isInteger(value) && value > 0;
  if (!work.images.every((i) => isSize(i.width) && isSize(i.height))) {
    throw new ConvexError("Ảnh không hợp lệ.");
  }
  return { ...work, title, authorName };
}
