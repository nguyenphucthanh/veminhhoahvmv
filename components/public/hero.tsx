"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";
import { buttonVariants } from "@/components/ui/button";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="grid flex-1 items-center gap-8 py-12 md:grid-cols-2">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6 text-center md:items-start md:text-left"
        >
          <motion.h1
            variants={item}
            className="text-4xl font-bold text-balance lg:text-6xl lg:leading-tight"
          >
            Với một cây bút&nbsp;chì, bạn đã có thể bắt&nbsp;đầu vẽ
          </motion.h1>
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
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative size-full"
            >
              <Image
                src="/banner-02.png"
                alt="Hình minh họa nhân vật cầm cây bút chì lớn và vẫy tay chào"
                fill
                preload
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
