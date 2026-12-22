"use client";

import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const teachers = [
  {
    title: "Cô",
    saintName: "Têrêsa",
    fullName: "Tô Phương Thảo",
    roles: ["Thư pháp Công giáo", "Chủ nhiệm tổ Nghệ Thuật"],
    photo: "/teresa-to-phuong-thao.jpg",
  },
  {
    title: "Thầy",
    saintName: "Gioan Baotixita",
    fullName: "Nguyễn Phúc Thanh",
    roles: ["Vẽ minh họa"],
    photo: "/gioan-baotixita-nguyen-phuc-thanh.jpeg",
  },
  {
    title: "Cô",
    saintName: "Maria",
    fullName: "Nguyễn Thị Thanh Thủy",
    roles: ["Thiết kế"],
    photo: "/maria-nguyen-thi-thanh-thuy.jpg",
  },
  {
    title: "Thầy",
    saintName: "Pascal",
    fullName: "Nguyễn Khánh Toàn",
    roles: ["Dựng phim"],
    photo: "/pascal-nguyen-khanh-toan.jpg",
  },
];

function TeacherCard({
  title,
  saintName,
  fullName,
  roles,
  photo,
  delay = 0,
}: (typeof teachers)[number] & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="grid"
    >
      <Card>
        <Image
          src={photo}
          alt={`${title} ${saintName} ${fullName}`}
          width={600}
          height={600}
          className="aspect-square w-full object-cover"
        />
        {/* ponytail: data-slot="card-footer" makes Card drop its bottom padding so the panel sits flush */}
        <div
          data-slot="card-footer"
          className="relative flex flex-1 flex-col gap-4 bg-primary p-6 pt-2 text-primary-foreground -mt-1"
        >
          {/* Wave spans the Card gap (bottom third) and dips into the photo's lower-left (top two thirds) */}
          <svg
            viewBox="0 0 100 12"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-x-0 bottom-full block h-12 w-full translate-y-px fill-primary"
          >
            <path d="M0 0H52C64 0 66 8 80 8H100V12H0Z" />
          </svg>
          <div className="flex flex-col gap-1">
            <p className="text-base">
              {title} <span className="italic">{saintName}</span>
            </p>
            <h3 className="text-xl leading-tight font-semibold">{fullName}</h3>
          </div>
          <Separator className="bg-primary-foreground/20" />
          <ul className="flex flex-col gap-1 text-base">
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
      </Card>
    </motion.div>
  );
}

export function Teachers() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="flex flex-col gap-8 py-12">
        <h2 className="text-center text-3xl font-semibold">Ban giảng viên</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher, index) => (
            <TeacherCard
              key={teacher.fullName}
              {...teacher}
              delay={index * 0.15}
            />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
