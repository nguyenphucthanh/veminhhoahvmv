"use client";

import { MotionConfig, motion } from "motion/react";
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
    <MotionConfig reducedMotion="user">
      <ul className="grid auto-rows-32 grid-flow-dense grid-cols-2 gap-2 md:auto-rows-48 md:grid-cols-4 md:gap-4">
        {images.map((image, i) => (
          <motion.li
            key={image.src}
            // Even tiles flip horizontally, odd tiles vertically
            initial={{
              opacity: 0,
              [i % 2 ? "rotateX" : "rotateY"]: 90,
              transformPerspective: 800,
            }}
            whileInView={{ opacity: 1, rotateX: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.1, ease: "linear" }}
            className={cn("grid", tileSpans[i % 16])}
          >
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
          </motion.li>
        ))}
      </ul>
      <ImageLightbox
        images={images}
        index={index}
        onClose={() => setIndex(-1)}
      />
    </MotionConfig>
  );
}
