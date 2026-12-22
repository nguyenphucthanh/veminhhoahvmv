import type { Metadata } from "next";
import { WatercolorBloom } from "@/components/public/watercolor-bloom";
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
    // page-level isolate: every bloom sits under all sections
    <div className="relative isolate flex flex-1 flex-col gap-8">
      <WatercolorBloom
        src="/art-0.webp"
        origin="100% 0%"
        objectClass="object-right-top"
        className="-top-12 right-[calc(50%-50vw)] w-[45vw]"
      />
      <Hero />
      <PatronSaint />
      <div className="relative">
        <WatercolorBloom
          src="/art-2.webp"
          origin="100% 40%"
          objectClass="object-right"
          className="top-0 right-[calc(50%-50vw)] w-[70vw] -translate-y-1/2"
        />
        <ClassGallery />
      </div>
      <Teachers />
      <GoodShepherd />
    </div>
  );
}
