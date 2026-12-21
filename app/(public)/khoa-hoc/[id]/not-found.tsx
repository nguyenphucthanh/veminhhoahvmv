import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function CourseNotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Không tìm thấy khóa học</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/khoa-hoc" />}
        >
          Xem tất cả khóa học
        </Button>
      </EmptyContent>
    </Empty>
  );
}
