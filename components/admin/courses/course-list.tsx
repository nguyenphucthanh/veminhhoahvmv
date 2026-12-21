"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useMutation, usePaginatedQuery } from "convex/react";
import {
  CopyIcon,
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { errorMessage, formatDate, weekdayLabel } from "@/lib/course";

const PAGE_SIZE = 10;

export function CourseList() {
  const router = useRouter();
  const { results, status, loadMore } = usePaginatedQuery(
    api.courses.list,
    {},
    { initialNumItems: PAGE_SIZE + 1 },
  );
  const duplicate = useMutation(api.courses.duplicate);
  const remove = useMutation(api.courses.remove);

  const [requestedPage, setPage] = useState(0);
  const [deleting, setDeleting] = useState<Doc<"courses"> | null>(null);
  const [pending, setPending] = useState(false);

  // Step back if deletions emptied the page being viewed.
  const page =
    status === "Exhausted"
      ? Math.min(
          requestedPage,
          Math.max(0, Math.ceil(results.length / PAGE_SIZE) - 1),
        )
      : requestedPage;
  const end = (page + 1) * PAGE_SIZE;
  const rows = results.slice(page * PAGE_SIZE, end);
  const loading = status === "LoadingFirstPage" || status === "LoadingMore";

  // Keep one item beyond this page loaded, to know whether a next page exists.
  useEffect(() => {
    if (status === "CanLoadMore" && results.length <= end) {
      loadMore(end + 1 - results.length);
    }
  }, [status, results.length, end, loadMore]);

  async function handleDuplicate(id: Id<"courses">) {
    try {
      await duplicate({ id });
      // The copy is the newest course, so it is on the first page.
      setPage(0);
      toast.add({ title: "Đã nhân bản khóa học", type: "success" });
    } catch (caught) {
      toast.add({ title: errorMessage(caught), type: "error" });
    }
  }

  async function handleDelete(id: Id<"courses">) {
    setPending(true);
    try {
      await remove({ id });
      setDeleting(null);
      toast.add({ title: "Đã xóa khóa học", type: "success" });
    } catch (caught) {
      toast.add({ title: errorMessage(caught), type: "error" });
    }
    setPending(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button
          nativeButton={false}
          render={<Link href="/admin/khoa-hoc/moi" />}
        >
          <PlusIcon data-icon="inline-start" />
          Thêm khóa học
        </Button>
      </div>

      {rows.length === 0 && loading ? (
        <Skeleton className="h-64 w-full" />
      ) : rows.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Chưa có khóa học</EmptyTitle>
            <EmptyDescription>
              Bấm “Thêm khóa học” để tạo khóa học đầu tiên.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <Card>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <span className="sr-only">Ảnh đại diện</span>
                  </TableHead>
                  <TableHead>Tên khóa học</TableHead>
                  <TableHead>Bắt đầu</TableHead>
                  <TableHead>Kết thúc</TableHead>
                  <TableHead>Thời khóa biểu</TableHead>
                  <TableHead>
                    <span className="sr-only">Thao tác</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((course) => (
                  <TableRow key={course._id}>
                    <TableCell>
                      {course.imageUrl && (
                        <Image
                          src={course.imageUrl}
                          alt=""
                          width={48}
                          height={48}
                          unoptimized
                          className="size-12 rounded-md object-cover"
                        />
                      )}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="link"
                        nativeButton={false}
                        render={<Link href={`/admin/khoa-hoc/${course._id}`} />}
                      >
                        {course.title}
                      </Button>
                    </TableCell>
                    <TableCell>{formatDate(course.startDate)}</TableCell>
                    <TableCell>{formatDate(course.endDate)}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        {course.timetable.map((slot, index) => (
                          <span key={index}>
                            {weekdayLabel(slot.weekday)}, {slot.startTime}–
                            {slot.endTime}
                          </span>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Thao tác: ${course.title}`}
                            />
                          }
                        >
                          <MoreHorizontalIcon />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-auto">
                          <DropdownMenuItem
                            onClick={() =>
                              router.push(`/admin/khoa-hoc/${course._id}`)
                            }
                          >
                            <PencilIcon />
                            Sửa
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDuplicate(course._id)}
                          >
                            <CopyIcon />
                            Nhân bản
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => setDeleting(course)}
                          >
                            <Trash2Icon />
                            Xóa
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {(page > 0 || results.length > end) && (
        <nav
          aria-label="Phân trang"
          className="flex items-center justify-end gap-2"
        >
          <Button
            variant="outline"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            Trước
          </Button>
          <span className="text-sm text-muted-foreground">
            Trang {page + 1}
          </span>
          <Button
            variant="outline"
            disabled={results.length <= end}
            onClick={() => setPage(page + 1)}
          >
            Sau
          </Button>
        </nav>
      )}

      <AlertDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xóa khóa học?</AlertDialogTitle>
            <AlertDialogDescription>
              Khóa học “{deleting?.title}” sẽ bị xóa vĩnh viễn.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={pending}
              onClick={() => deleting && handleDelete(deleting._id)}
            >
              {pending && <Spinner data-icon="inline-start" />}
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
