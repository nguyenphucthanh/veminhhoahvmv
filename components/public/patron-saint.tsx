"use client";

import Image from "next/image";
import { MotionConfig, motion } from "motion/react";

export function PatronSaint() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="grid items-center gap-8 py-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto w-full max-w-2xl md:order-last"
        >
          <Image
            src="/saint-luke.jpg"
            width={1000}
            height={1088}
            alt="Tranh Thánh Luca đang vẽ chân dung Đức Mẹ bồng Chúa Hài Đồng"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl shadow-lg"
          />
        </motion.div>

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
            Vì thế, các họa sĩ nhận ngài làm bổn mạng. Hội Thánh mừng lễ ngài vào
            ngày 18 tháng 10.
          </p>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
