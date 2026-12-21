import type { Metadata } from "next";
import { WorkEditor } from "@/components/admin/works/work-editor";

export const metadata: Metadata = { title: "Sửa tác phẩm" };

export default async function EditWorkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <WorkEditor id={id} />;
}
