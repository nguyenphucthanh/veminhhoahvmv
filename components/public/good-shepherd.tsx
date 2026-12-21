"use client";

import Image from "next/image";
import { MotionConfig, motion } from "motion/react";

export function GoodShepherd() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="py-12">
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center"
        >
          <Image
            src="/banner-01.png"
            width={640}
            height={640}
            alt="Chúa Giêsu Mục Tử nhân lành ẵm chiên con giữa đàn chiên"
            sizes="(min-width: 448px) 448px, 100vw"
            className="h-auto w-full max-w-md"
          />
          <blockquote className="text-xl font-semibold text-balance">
            “Tôi chính là Mục Tử nhân lành. Mục Tử nhân lành hy sinh mạng sống
            mình cho đoàn chiên.”
          </blockquote>
          <figcaption className="text-sm text-muted-foreground">
            Ga 10,11
          </figcaption>
        </motion.figure>
      </section>
    </MotionConfig>
  );
}
