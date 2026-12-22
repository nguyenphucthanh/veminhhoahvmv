"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { HERO_ALT, HeroDrawing } from "./hero-drawing";

const TITLE = "Với một cây bút\u00a0chì, bạn đã có thể bắt\u00a0đầu vẽ";

const CHAR_DELAY = 0.05;

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  // sub text and buttons wait for the title to finish typing
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        delayChildren: reduceMotion ? 0 : Array.from(TITLE).length * CHAR_DELAY,
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="grid flex-1 items-center gap-8 py-12 md:grid-cols-2">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6 text-center md:items-start md:text-left"
        >
          <h1 className="text-4xl font-bold text-balance lg:text-6xl lg:leading-tight">
            <span className="sr-only">{TITLE}</span>
            {/* every character is laid out up front, so typing causes no layout shift */}
            <span aria-hidden>
              {Array.from(TITLE).map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: reduceMotion ? 0 : i * CHAR_DELAY,
                    duration: 0,
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>
          <motion.p variants={item} className="text-base text-muted-foreground">
            Cùng Lớp Vẽ Minh Họa HVMV đi từ những nét chì đầu tiên.
          </motion.p>
          <motion.div
            variants={item}
            className="flex flex-wrap justify-center gap-4 md:justify-start"
          >
            <Link href="/khoa-hoc" className={buttonVariants({ size: "lg" })}>
              Xem khóa học
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
            <Link
              href="/goc-trien-lam"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Góc triển lãm
            </Link>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto aspect-square w-full max-w-2xl md:order-first">
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            {reduceMotion ? (
              <Image
                src="/banner-02.webp"
                alt={HERO_ALT}
                fill
                preload
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain"
                fetchPriority="high"
              />
            ) : (
              <HeroDrawing />
            )}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
