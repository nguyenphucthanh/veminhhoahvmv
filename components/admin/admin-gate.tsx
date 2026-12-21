"use client";

import { useAuth } from "@clerk/nextjs";
import { useConvexAuth, useQuery } from "convex/react";
import { LockIcon } from "lucide-react";
import { api } from "@/convex/_generated/api";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";

// The server functions enforce access; this only explains why a page is empty.
export function AdminGate({ children }: { children: React.ReactNode }) {
  const { userId } = useAuth();
  const { isLoading, isAuthenticated } = useConvexAuth();
  const isAdmin = useQuery(api.admin.isAdmin, isAuthenticated ? {} : "skip");

  if (isLoading || (isAuthenticated && isAdmin === undefined)) {
    return <Skeleton className="h-64 w-full" />;
  }

  if (!isAdmin) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <LockIcon />
          </EmptyMedia>
          <EmptyTitle>Không có quyền truy cập</EmptyTitle>
          <EmptyDescription>
            {isAuthenticated
              ? `Tài khoản ${userId} chưa được cấp quyền quản trị.`
              : "Máy chủ chưa xác thực được tài khoản của bạn."}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return children;
}
