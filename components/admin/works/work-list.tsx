"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useMutation, usePaginatedQuery } from "convex/react";
import {
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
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
import { errorMessage } from "@/lib/course";

const PAGE_SIZE = 10;

export function WorkList() {
  const router = useRouter();
  const { results, status, loadMore } = usePaginatedQuery(
    api.works.list,
    {},
    { initialNumItems: PAGE_SIZE + 1 },
  );
  const remove = useMutation(api.works.remove);

  const [requestedPage, setPage] = useState(0);
  const [deleting, setDeleting] = useState<{
    _id: Id<"works">;
    title: string;
  } | null>(null);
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

  async function handleDelete(id: Id<"works">) {
    setPending(true);
    try {
      await remove({ id });
      setDeleting(null);
      toast.add({ title: "Đã xóa tác phẩm", type: "success" });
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
          render={<Link href="/admin/tac-pham/moi" />}
        >
          <PlusIcon data-icon="inline-start" />
          Thêm tác phẩm
        </Button>
      </div>

      {rows.length === 0 && loading ? (
        <Skeleton className="h-64 w-full" />
      ) : rows.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Chưa có tác phẩm</EmptyTitle>
            <EmptyDescription>
              Bấm “Thêm tác phẩm” để tạo tác phẩm đầu tiên.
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
                    <span className="sr-only">Ảnh bìa</span>
                  </TableHead>
                  <TableHead>Tên tác phẩm</TableHead>
                  <TableHead>Tác giả</TableHead>
                  <TableHead>Số ảnh</TableHead>
                  <TableHead>
                    <span className="sr-only">Thao tác</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((work) => (
                  <TableRow key={work._id}>
                    <TableCell>
                      {work.cover.url && (
                        <Image
                          src={work.cover.url}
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
                        render={<Link href={`/admin/tac-pham/${work._id}`} />}
                      >
                        {work.title}
                      </Button>
                    </TableCell>
                    <TableCell>{work.authorName}</TableCell>
                    <TableCell>{work.imageCount}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Thao tác: ${work.title}`}
                            />
                          }
                        >
                          <MoreHorizontalIcon />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-auto">
                          <DropdownMenuItem
                            onClick={() =>
                              router.push(`/admin/tac-pham/${work._id}`)
                            }
                          >
                            <PencilIcon />
                            Sửa
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => setDeleting(work)}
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
            <AlertDialogTitle>Xóa tác phẩm?</AlertDialogTitle>
            <AlertDialogDescription>
              Tác phẩm “{deleting?.title}” sẽ bị xóa vĩnh viễn.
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
