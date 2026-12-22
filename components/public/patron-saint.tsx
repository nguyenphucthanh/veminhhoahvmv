"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const SRC = "/saint-luke.jpg";
const IMAGE_W = 1000;
const IMAGE_H = 1088;
const COLUMNS = 64;
const ROWS = Math.round((COLUMNS * IMAGE_H) / IMAGE_W);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

/**
 * Gold specks drift in the air, then gather into a pixel mosaic of the
 * painting and dissolve into the real image. Inspired by motion.dev's
 * three-tsl example, done in Canvas 2D so no three.js is needed.
 */
function SparkleImage() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(boxRef, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const [formed, setFormed] = useState(false);

  useEffect(() => {
    if (!inView || reduced) return;
    const box = boxRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let stop = () => {};
    let cancelled = false;

    const img = new window.Image();
    img.src = SRC;
    img.decode().then(() => {
      if (cancelled) return;

      // One pixel per cell: let the browser average the photo down to the grid.
      const sampler = document.createElement("canvas");
      sampler.width = COLUMNS;
      sampler.height = ROWS;
      const sctx = sampler.getContext("2d", { willReadFrequently: true })!;
      sctx.drawImage(img, 0, 0, COLUMNS, ROWS);
      const pixels = sctx.getImageData(0, 0, COLUMNS, ROWS).data;

      const dpr = Math.min(window.devicePixelRatio, 2);
      const area = canvas.getBoundingClientRect();
      const target = box.getBoundingClientRect();
      canvas.width = area.width * dpr;
      canvas.height = area.height * dpr;
      ctx.scale(dpr, dpr);

      const styles = getComputedStyle(canvas);
      const golds = [
        styles.getPropertyValue("--chart-1"),
        styles.getPropertyValue("--chart-2"),
      ];
      const cell = target.width / COLUMNS;
      const offsetX = target.left - area.left;
      const offsetY = target.top - area.top;

      const particles = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
        const col = i % COLUMNS;
        const row = Math.floor(i / COLUMNS);
        const p = i * 4;
        return {
          fromX: Math.random() * area.width,
          fromY: Math.random() * area.height,
          toX: offsetX + col * cell,
          toY: offsetY + row * cell,
          // Top of the painting forms first, with some randomness.
          delay: (row / ROWS) * 0.35 + Math.random() * 0.25,
          phase: Math.random() * Math.PI * 2,
          speed: 2 + Math.random() * 4,
          gold: golds[i % 2],
          colour: `rgb(${pixels[p]} ${pixels[p + 1]} ${pixels[p + 2]})`,
        };
      });

      const draw = (progress: number) => {
        const t = performance.now() / 1000;
        ctx.clearRect(0, 0, area.width, area.height);
        for (const s of particles) {
          const k = easeInOut(clamp01((progress - s.delay) / 0.4));
          const drift = (1 - k) * 12;
          const x =
            s.fromX + (s.toX - s.fromX) * k + Math.sin(t + s.phase) * drift;
          const y =
            s.fromY +
            (s.toY - s.fromY) * k +
            Math.cos(t * 0.8 + s.phase) * drift;
          const size = 1.5 + (cell + 0.5 - 1.5) * k;
          const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(t * s.speed + s.phase));

          ctx.globalAlpha = (1 - k) * twinkle;
          ctx.fillStyle = s.gold;
          ctx.fillRect(x, y, size, size);
          ctx.globalAlpha = k;
          ctx.fillStyle = s.colour;
          ctx.fillRect(x, y, size, size);
        }
      };

      // ponytail: ~4.5k fillRect pairs per frame, fine on Canvas 2D; WebGL if COLUMNS grows a lot.
      const controls = animate(0, 1, {
        duration: 3.2,
        ease: "linear",
        onUpdate: draw,
        onComplete: () => setFormed(true),
      });
      stop = () => controls.stop();
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, [inView, reduced]);

  return (
    <div ref={boxRef} className="relative">
      {!reduced && (
        <motion.canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none absolute -inset-12 size-[calc(100%+6rem)]"
          animate={{ opacity: formed ? 0 : 1 }}
          transition={{ duration: 0.8 }}
        />
      )}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: reduced ? (inView ? 1 : 0) : formed ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image
          src={SRC}
          width={IMAGE_W}
          height={IMAGE_H}
          alt="Tranh Thánh Luca đang vẽ chân dung Đức Mẹ bồng Chúa Hài Đồng"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full shadow-lg"
        />
      </motion.div>
    </div>
  );
}

export function PatronSaint() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="grid items-center gap-8 py-12 md:grid-cols-2">
        <div className="mx-auto w-full max-w-2xl md:order-last">
          <SparkleImage />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mx-auto flex max-w-2xl flex-col gap-4 text-base"
        >
          <h2 className="flex flex-col gap-1">
            <span className="text-base text-muted-foreground">
              Bổn mạng lớp nghệ thuật
            </span>
            <span className="text-xl font-semibold">Thánh Luca</span>
          </h2>
          <p>
            Thánh Luca là tác giả sách Tin Mừng thứ ba và sách Công vụ Tông đồ.
            Thánh Phaolô gọi ngài là “người thầy thuốc yêu quý” (Cl 4,14).
          </p>
          <p>
            Theo truyền thống của Hội Thánh, ngài cũng là người đầu tiên vẽ chân
            dung Đức Mẹ. Tin Mừng của ngài kể nhiều nhất về Mẹ: Truyền Tin, Thăm
            Viếng, Giáng Sinh, như một bức họa bằng lời.
          </p>
          <p>
            Vì thế, các họa sĩ nhận ngài làm bổn mạng. Hội Thánh mừng lễ ngài
            vào ngày 18 tháng 10.
          </p>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
