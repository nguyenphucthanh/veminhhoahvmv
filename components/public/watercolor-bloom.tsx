"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  animate,
  useReducedMotion,
} from "motion/react";

/**
 * Watercolor paint spreading outward from the left edge: a soft radial mask
 * grows while the paint un-blurs and settles, like wet pigment bleeding in.
 */
export function WatercolorBloom({
  src,
  className,
  origin,
  objectClass,
}: {
  src: string;
  /** position + size; the art is a square that bleeds off one or two page edges */
  className: string;
  /** where the paint starts spreading, as a CSS position e.g. "0% 60%" */
  origin: string;
  objectClass: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const radius = useMotionValue(reduced ? 160 : 0);
  const blur = useMotionValue(reduced ? 0 : 14);
  const opacity = useMotionValue(reduced ? 0.55 : 0);

  useMotionValueEvent(radius, "change", (r) => {
    // feathered edge: the wet front is 35% wide
    const mask = `radial-gradient(circle at ${origin}, black ${r * 0.65}%, transparent ${r}%)`;
    if (ref.current) {
      ref.current.style.maskImage = mask;
      ref.current.style.webkitMaskImage = mask;
    }
  });
  useMotionValueEvent(blur, "change", (b) => {
    if (ref.current) ref.current.style.filter = `blur(${b}px)`;
  });

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = [
      animate(radius, 160, { duration: 1.8, ease: [0.22, 0.6, 0.3, 1] }),
      animate(blur, 0, { duration: 2, ease: "easeOut" }),
      animate(opacity, 0.55, { duration: 0.7, ease: "easeOut" }),
    ];
    return () => controls.forEach((c) => c.stop());
  }, [inView, reduced, radius, blur, opacity]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ opacity, maskImage: "none" }}
      className={`pointer-events-none absolute -z-10 aspect-square select-none ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="70vw"
        className={`object-contain ${objectClass}`}
      />
    </motion.div>
  );
}
