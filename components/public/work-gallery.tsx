"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePaginatedQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Masonry } from "@/components/shared/masonry";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

const PAGE_SIZE = 20;

export function WorkGallery() {
  const { results, status, loadMore } = usePaginatedQuery(
    api.works.listPublic,
    {},
    { initialNumItems: PAGE_SIZE },
  );
  const sentinel = useRef<HTMLDivElement>(null);

  // Load the next page shortly before the bottom scrolls into view.
  useEffect(() => {
    const node = sentinel.current;
    if (!node || status !== "CanLoadMore") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore(PAGE_SIZE);
      },
      { rootMargin: "400px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [status, loadMore]);

  if (status === "LoadingFirstPage")
    return <Skeleton className="h-64 w-full" />;

  if (results.length === 0 && status === "Exhausted") {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Chưa có tác phẩm</EmptyTitle>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <>
      <Masonry
        items={results}
        getKey={(work) => work._id}
        getRatio={(work) => work.cover.height / work.cover.width}
      >
        {(work) => (
          <Link
            href={`/goc-trien-lam/${work._id}`}
            className="group flex flex-col gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <div className="overflow-hidden rounded-lg bg-muted">
              {work.cover.url && (
                <Image
                  src={work.cover.url}
                  alt={work.title}
                  width={work.cover.width}
                  height={work.cover.height}
                  unoptimized
                  className="h-auto w-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-semibold underline-offset-4 group-hover:underline">
                {work.title}
              </h2>
              <p className="text-sm text-muted-foreground">{work.authorName}</p>
            </div>
          </Link>
        )}
      </Masonry>
      <div ref={sentinel} className="flex justify-center">
        {status === "LoadingMore" && <Spinner />}
      </div>
    </>
  );
}
