"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageLightbox } from "@/components/shared/image-lightbox";
import { cn } from "@/lib/utils";

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

// Repeats every 16 images. With exactly 16, the grid has no holes at 2 or 4 columns.
const tileSpans: Record<number, string> = {
  0: "col-span-2 row-span-2",
  7: "row-span-2",
  10: "row-span-2",
  13: "col-span-2 row-span-2",
};

export function ImageGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <ul className="grid auto-rows-32 grid-flow-dense grid-cols-2 gap-2 md:auto-rows-48 md:grid-cols-4 md:gap-4">
        {images.map((image, i) => (
          <li key={image.src} className={cn("grid", tileSpans[i % 16])}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Phóng to: ${image.alt}`}
              className="group relative cursor-zoom-in overflow-hidden rounded-lg bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
              />
            </button>
          </li>
        ))}
      </ul>
      <ImageLightbox
        images={images}
        index={index}
        onClose={() => setIndex(-1)}
      />
    </>
  );
}
