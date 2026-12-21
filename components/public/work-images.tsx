"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageLightbox } from "@/components/shared/image-lightbox";
import { Masonry } from "@/components/shared/masonry";

type WorkImage = {
  src: string;
  thumbnail: string;
  alt: string;
  width: number;
  height: number;
};

export function WorkImages({ images }: { images: WorkImage[] }) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <Masonry
        items={images}
        getKey={(image) => image.src}
        getRatio={(image) => image.height / image.width}
      >
        {(image, i) => (
          <button
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Phóng to: ${image.alt}`}
            className="group block w-full cursor-zoom-in overflow-hidden rounded-lg bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <Image
              src={image.thumbnail}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              className="h-auto w-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
            />
          </button>
        )}
      </Masonry>
      <ImageLightbox
        images={images}
        index={index}
        onClose={() => setIndex(-1)}
      />
    </>
  );
}
