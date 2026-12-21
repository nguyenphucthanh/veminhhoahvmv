import type { Metadata } from "next";
import { WorkGallery } from "@/components/public/work-gallery";

export const metadata: Metadata = { title: "Góc triển lãm" };

export default function GalleryPage() {
  return (
    <>
      <h1 className="text-center text-2xl font-semibold md:text-4xl">
        Góc triển lãm
      </h1>
      <WorkGallery />
    </>
  );
}
