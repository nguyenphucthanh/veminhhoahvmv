"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox, { type SlotStyles } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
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

// Replace the library's black theme with our color tokens.
const lightboxStyles: SlotStyles = {
  root: {
    "--yarl__color_backdrop": "var(--background)",
    "--yarl__color_button": "var(--muted-foreground)",
    "--yarl__color_button_active": "var(--foreground)",
    "--yarl__color_button_disabled": "var(--border)",
    "--yarl__button_filter": "none",
  },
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
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={images}
        styles={lightboxStyles}
        labels={{
          Previous: "Ảnh trước",
          Next: "Ảnh sau",
          Close: "Đóng",
          Slide: "ảnh",
          Carousel: "trình chiếu",
          Lightbox: "Xem ảnh",
          "Photo gallery": "Thư viện ảnh",
          "{index} of {total}": "{index} trên {total}",
        }}
      />
    </>
  );
}
