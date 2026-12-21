"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { PlusIcon } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, toDateString } from "@/lib/course";

export function Dashboard() {
  const data = useQuery(api.admin.dashboard, {
    today: toDateString(new Date()),
  });

  if (data === undefined) return <Skeleton className="h-64 w-full" />;

  const stats = [
    { label: "Tổng số khóa học", value: data.courseCount },
    { label: "Khóa học đang diễn ra", value: data.ongoingCount },
    { label: "Khóa học sắp khai giảng", value: data.upcomingCount },
    { label: "Tác phẩm", value: data.workCount },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap justify-end gap-2">
        <Button
          nativeButton={false}
          render={<Link href="/admin/khoa-hoc/moi" />}
        >
          <PlusIcon data-icon="inline-start" />
          Thêm khóa học
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/tac-pham/moi" />}
        >
          <PlusIcon data-icon="inline-start" />
          Thêm tác phẩm
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle>
                <span className="text-2xl font-semibold tabular-nums">
                  {stat.value}
                </span>
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <RecentList
          title="Khóa học đang và sắp diễn ra"
          empty="Không có khóa học nào sắp tới"
          items={data.courses.map((course) => ({
            id: course._id,
            href: `/admin/khoa-hoc/${course._id}`,
            title: course.title,
            description: `${formatDate(course.startDate)} – ${formatDate(course.endDate)}`,
          }))}
        />
        <RecentList
          title="Tác phẩm mới thêm"
          empty="Chưa có tác phẩm"
          items={data.works.map((work) => ({
            id: work._id,
            href: `/admin/tac-pham/${work._id}`,
            title: work.title,
            description: work.authorName,
          }))}
        />
      </div>
    </div>
  );
}

function RecentList({
  title,
  empty,
  items,
}: {
  title: string;
  empty: string;
  items: { id: string; href: string; title: string; description: string }[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="text-xl font-semibold">{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>{empty}</EmptyTitle>
            </EmptyHeader>
          </Empty>
        ) : (
          <ItemGroup>
            {items.map((item) => (
              <Item
                key={item.id}
                variant="outline"
                role="listitem"
                render={<Link href={item.href} />}
              >
                <ItemContent>
                  <ItemTitle>{item.title}</ItemTitle>
                  <ItemDescription>{item.description}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        )}
      </CardContent>
    </Card>
  );
}
