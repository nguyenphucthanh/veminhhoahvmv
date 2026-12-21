"use client";

import { usePathname } from "next/navigation";

export function PageTitle() {
  const pathname = usePathname();
  const title = pathname.startsWith("/admin/khoa-hoc")
    ? "Khóa học"
    : pathname.startsWith("/admin/tac-pham")
      ? "Tác phẩm"
      : "Tổng quan";

  return <h1 className="text-2xl font-semibold">{title}</h1>;
}
