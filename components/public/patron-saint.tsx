"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { WatercolorBloom } from "./watercolor-bloom";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const SRC = "/saint-luke.webp";
const IMAGE_W = 1000;
const IMAGE_H = 1088;
const SPARKS = 700;
// Progress units: last spark lands at 1.0, its bloom finishes at END.
const LAND = 0.4;
const BLOOM = 0.35;
const END = 1 + BLOOM;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Gold specks drift in the air, then land on the painting; each one blooms
 * a soft circle of the real image until the blooms cover it. Inspired by
 * motion.dev's three-tsl example, done in Canvas 2D so no three.js is needed.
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

      const dpr = Math.min(window.devicePixelRatio, 2);
      const area = canvas.getBoundingClientRect();
      const target = box.getBoundingClientRect();
      const offsetX = target.left - area.left;
      const offsetY = target.top - area.top;

      const sized = (c: HTMLCanvasElement) => {
        c.width = area.width * dpr;
        c.height = area.height * dpr;
        const context = c.getContext("2d")!;
        context.scale(dpr, dpr);
        return context;
      };
      sized(canvas);
      const mask = document.createElement("canvas");
      const mctx = sized(mask);

      // Soft dot stamped into the mask; only its alpha matters.
      const dot = document.createElement("canvas");
      dot.width = dot.height = 64;
      const dctx = dot.getContext("2d")!;
      const glow = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      glow.addColorStop(0.4, "#000");
      glow.addColorStop(1, "transparent");
      dctx.fillStyle = glow;
      dctx.fillRect(0, 0, 64, 64);

      const styles = getComputedStyle(canvas);
      const golds = [
        styles.getPropertyValue("--chart-1"),
        styles.getPropertyValue("--chart-2"),
      ];
      // Bloom radius ≈ 2.5× average spacing so neighbours overlap with no gaps.
      const radius = 2.5 * Math.sqrt((target.width * target.height) / SPARKS);

      const sparks = Array.from({ length: SPARKS }, (_, i) => {
        const v = Math.random();
        return {
          fromX: Math.random() * area.width,
          fromY: Math.random() * area.height,
          toX: offsetX + Math.random() * target.width,
          toY: offsetY + v * target.height,
          // Top of the painting forms first, with some randomness.
          delay: v * 0.35 + Math.random() * 0.25,
          phase: Math.random() * Math.PI * 2,
          speed: 2 + Math.random() * 4,
          gold: golds[i % 2],
        };
      });

      const draw = (progress: number) => {
        const t = performance.now() / 1000;

        // 1. Mask: a soft bloom around every landed spark.
        mctx.clearRect(0, 0, area.width, area.height);
        // Fill any leftover gaps at the very end.
        mctx.globalAlpha = clamp01((progress - 1.2) / (END - 1.2));
        mctx.fillRect(offsetX, offsetY, target.width, target.height);
        mctx.globalAlpha = 1;
        for (const s of sparks) {
          const bloom = easeOut(clamp01((progress - s.delay - LAND) / BLOOM));
          if (bloom === 0) continue;
          const r = radius * bloom;
          mctx.drawImage(dot, s.toX - r, s.toY - r, r * 2, r * 2);
        }

        // 2. Real painting, kept only where the mask is.
        ctx.clearRect(0, 0, area.width, area.height);
        ctx.globalAlpha = 1;
        ctx.drawImage(img, offsetX, offsetY, target.width, target.height);
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(mask, 0, 0, area.width, area.height);
        ctx.globalCompositeOperation = "source-over";

        // 3. Gold specks on top, fading as their bloom opens.
        for (const s of sparks) {
          const local = progress - s.delay;
          const k = easeInOut(clamp01(local / LAND));
          const bloom = clamp01((local - LAND) / BLOOM);
          if (bloom === 1) continue;
          const drift = (1 - k) * 12;
          const x =
            s.fromX + (s.toX - s.fromX) * k + Math.sin(t + s.phase) * drift;
          const y =
            s.fromY +
            (s.toY - s.fromY) * k +
            Math.cos(t * 0.8 + s.phase) * drift;
          const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(t * s.speed + s.phase));
          ctx.globalAlpha = twinkle * (1 - bloom);
          ctx.fillStyle = s.gold;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      };

      const controls = animate(0, END, {
        duration: 4,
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
      <div className="relative">
        <WatercolorBloom
          src="/art-01.webp"
          origin="0% 60%"
          objectClass="object-left"
          className="top-0 left-[calc(50%-50vw)] w-[70vw] -translate-x-1/4 -translate-y-1/2"
        />
        <section className="grid items-center gap-8 overflow-x-clip py-12 md:grid-cols-2">
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 md:order-last">
            <SparkleImage />
            <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
              <li>
                Tên tác phẩm: Thánh Luca vẽ Đức Trinh Nữ (tên gốc tiếng Ý: San
                Luca ritrae la Vergine, tiếng Anh: St. Luke Painting the
                Virgin).
              </li>
              <li>Tác giả: Giorgio Vasari.</li>
              <li>Thời gian sáng tác: khoảng năm 1565–1570.</li>
            </ul>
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
              <span className="text-4xl font-semibold">Thánh Luca</span>
            </h2>
            <div className="flex flex-col gap-4 pl-4 border-l border-border">
              <p>
                Thánh Luca là tác giả sách Tin Mừng thứ ba và sách Công vụ Tông
                đồ. Thánh Phaolô gọi ngài là “người thầy thuốc yêu quý” (Cl
                4,14).
              </p>
              <p>
                Theo truyền thống của Hội Thánh, ngài cũng là người đầu tiên vẽ
                chân dung Đức Mẹ. Tin Mừng của ngài kể nhiều nhất về Mẹ: Truyền
                Tin, Thăm Viếng, Giáng Sinh, như một bức họa bằng lời.
              </p>
              <p>
                Vì thế, các họa sĩ nhận ngài làm bổn mạng. Hội Thánh mừng lễ
                ngài vào ngày 18 tháng 10.
              </p>
            </div>
          </motion.div>
        </section>
      </div>
    </MotionConfig>
  );
}
