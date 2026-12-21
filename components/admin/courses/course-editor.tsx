"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CourseForm } from "@/components/admin/courses/course-form";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";

export function CourseEditor({ id }: { id: string }) {
  const course = useQuery(api.courses.get, { id });

  if (course === undefined) return <Skeleton className="h-64 w-full" />;

  if (course === null) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Không tìm thấy khóa học</EmptyTitle>
        </EmptyHeader>
        <EmptyContent>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/admin/khoa-hoc" />}
          >
            Về danh sách
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  return <CourseForm key={course._id} course={course} />;
}
