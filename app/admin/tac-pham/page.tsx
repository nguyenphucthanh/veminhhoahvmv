import type { Metadata } from "next";
import { WorkList } from "@/components/admin/works/work-list";

export const metadata: Metadata = { title: "Tác phẩm" };

export default function WorksPage() {
  return <WorkList />;
}
