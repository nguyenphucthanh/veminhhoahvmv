"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { WorkForm } from "@/components/admin/works/work-form";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";

export function WorkEditor({ id }: { id: string }) {
  const work = useQuery(api.works.get, { id });

  if (work === undefined) return <Skeleton className="h-64 w-full" />;

  if (work === null) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Không tìm thấy tác phẩm</EmptyTitle>
        </EmptyHeader>
        <EmptyContent>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/admin/tac-pham" />}
          >
            Về danh sách
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  return <WorkForm key={work._id} work={work} />;
}
