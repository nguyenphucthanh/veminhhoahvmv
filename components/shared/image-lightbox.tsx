"use client";

import Lightbox, { type SlotStyles } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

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

// Open while `index` is 0 or more.
export function ImageLightbox({
  images,
  index,
  onClose,
}: {
  images: { src: string; alt: string; width: number; height: number }[];
  index: number;
  onClose: () => void;
}) {
  return (
    <Lightbox
      open={index >= 0}
      index={index}
      close={onClose}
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
  );
}
