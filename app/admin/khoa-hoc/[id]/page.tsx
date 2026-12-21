import type { Metadata } from "next";
import { CourseEditor } from "@/components/admin/courses/course-editor";

export const metadata: Metadata = { title: "Sửa khóa học" };

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CourseEditor id={id} />;
}
