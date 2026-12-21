import type { Metadata } from "next";
import { CourseForm } from "@/components/admin/courses/course-form";

export const metadata: Metadata = { title: "Thêm khóa học" };

export default function NewCoursePage() {
  return <CourseForm />;
}
