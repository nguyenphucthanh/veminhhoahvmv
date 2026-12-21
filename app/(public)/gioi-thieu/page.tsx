import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/public/placeholder-page";

export const metadata: Metadata = { title: "Giới thiệu" };

export default function AboutPage() {
  return <PlaceholderPage title="Giới thiệu" />;
}
