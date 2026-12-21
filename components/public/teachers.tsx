"use client";

import { MotionConfig, motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const homeroomTeacher = {
  title: "Cô",
  saintName: "Têrêsa",
  fullName: "Tô Phương Thảo",
  role: "Cô chủ nhiệm",
  photo: "/teresa-to-phuong-thao.jpg",
};

const teachers = [
  {
    title: "Cô",
    saintName: "Têrêsa",
    fullName: "Tô Phương Thảo",
    role: "Thư pháp Công giáo",
    photo: "/teresa-to-phuong-thao.jpg",
  },
  {
    title: "Thầy",
    saintName: "Gioan Baotixita",
    fullName: "Nguyễn Phúc Thanh",
    role: "Vẽ minh họa",
    photo: "/gioan-baotixita-nguyen-phuc-thanh.jpg",
  },
  {
    title: "Cô",
    saintName: "Maria",
    fullName: "Nguyễn Thị Thanh Thủy",
    role: "Thiết kế",
    photo: "/maria-nguyen-thi-thanh-thuy.jpg",
  },
  {
    title: "Thầy",
    saintName: "Pascal",
    fullName: "Nguyễn Khánh Toàn",
    role: "Dựng phim",
    photo: "/pascal-nguyen-khanh-toan.jpg",
  },
];

function TeacherCard({
  title,
  saintName,
  fullName,
  role,
  photo,
  delay = 0,
}: {
  title: string;
  saintName: string;
  fullName: string;
  role: string;
  photo: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="relative grid pt-12"
    >
      <Card className="text-center">
        <CardHeader className="pt-12">
          <CardTitle className="flex flex-col gap-1">
            <span>{title}</span>
            <span className="italic">{saintName}</span>
            <span className="font-bold">{fullName}</span>
          </CardTitle>
          <CardDescription>{role}</CardDescription>
        </CardHeader>
      </Card>
      {/* Outside the Card, which clips overflow */}
      <Avatar className="absolute top-0 left-1/2 size-24 -translate-x-1/2">
        <AvatarImage src={photo} alt={`${title} ${saintName} ${fullName}`} />
        <AvatarFallback />
      </Avatar>
    </motion.div>
  );
}

export function Teachers() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="flex flex-col gap-8 py-12">
        <h2 className="text-center text-3xl font-semibold">Ban giảng viên</h2>
        <div className="mx-auto grid w-full max-w-xs">
          <TeacherCard {...homeroomTeacher} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher, index) => (
            <TeacherCard key={teacher.fullName} {...teacher} delay={index * 0.15} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
