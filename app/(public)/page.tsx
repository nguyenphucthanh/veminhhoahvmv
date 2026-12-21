import type { Metadata } from "next";
import { ClassGallery } from "@/components/public/class-gallery";
import { GoodShepherd } from "@/components/public/good-shepherd";
import { Hero } from "@/components/public/hero";
import { PatronSaint } from "@/components/public/patron-saint";
import { Teachers } from "@/components/public/teachers";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "/",
  "Lớp Vẽ Minh Họa HVMV: với một cây bút chì, bạn đã có thể bắt đầu vẽ. Cùng đi từ những nét chì đầu tiên.",
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <PatronSaint />
      <ClassGallery />
      <Teachers />
      <GoodShepherd />
    </>
  );
}
