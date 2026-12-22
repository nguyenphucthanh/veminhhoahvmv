"use client";

import Image from "next/image";
import { MotionConfig, motion } from "motion/react";

export function GoodShepherd() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="py-12">
        <motion.figure
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center"
        >
          <motion.div
            variants={{
              hidden: { filter: "grayscale(1)" },
              visible: { filter: "grayscale(0)" },
            }}
            transition={{ duration: 1.5, delay: 0.4, ease: "linear" }}
            className="w-full max-w-md"
          >
            <Image
              src="/banner-01.webp"
              width={640}
              height={640}
              alt="Chúa Giêsu Mục Tử nhân lành ẵm chiên con giữa đàn chiên"
              sizes="(min-width: 448px) 448px, 100vw"
              className="h-auto w-full"
            />
          </motion.div>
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
