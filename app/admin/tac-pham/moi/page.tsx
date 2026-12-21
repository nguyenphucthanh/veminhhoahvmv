import type { Metadata } from "next";
import { WorkForm } from "@/components/admin/works/work-form";

export const metadata: Metadata = { title: "Thêm tác phẩm" };

export default function NewWorkPage() {
  return <WorkForm />;
}
