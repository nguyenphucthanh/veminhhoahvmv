import type { Metadata } from "next";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { CourseList } from "@/components/public/course-list";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export const metadata: Metadata = { title: "Khóa học" };

export default async function CoursesPage() {
  // "YYYY-MM-DD" in Vietnam, wherever the server runs.
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date());
  const { current, past } = await fetchQuery(api.courses.listPublic, { today });

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <h1 className="text-center text-2xl font-semibold md:text-4xl">
        Khóa học
      </h1>
      {current.length + past.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Chưa có khóa học</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
          <CourseList title="Đang và sắp diễn ra" courses={current} />
          <CourseList title="Đã kết thúc" courses={past} />
        </>
      )}
    </div>
  );
}
