import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function WorkNotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Không tìm thấy tác phẩm</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/goc-trien-lam" />}
        >
          Xem tất cả tác phẩm
        </Button>
      </EmptyContent>
    </Empty>
  );
}
