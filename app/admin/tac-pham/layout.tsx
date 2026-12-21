import { AdminGate } from "@/components/admin/admin-gate";

export default function WorksLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminGate>{children}</AdminGate>;
}
