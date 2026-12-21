import type { Metadata } from "next";
import { CourseList } from "@/components/admin/courses/course-list";

export const metadata: Metadata = { title: "Khóa học" };

export default function CoursesPage() {
  return <CourseList />;
}
