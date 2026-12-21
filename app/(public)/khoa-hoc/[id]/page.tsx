import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { fetchQuery } from "convex/nextjs";
import {
  ArrowLeftIcon,
  CalendarDaysIcon,
  ClockIcon,
  ExternalLinkIcon,
} from "lucide-react";
import { api } from "@/convex/_generated/api";
import { links } from "@/components/public/contact-info";
import { RichText } from "@/components/public/rich-text";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, weekdayLabel } from "@/lib/course";

// The page and its title need the same course; fetch it once per request.
const getCourse = cache((id: string) =>
  fetchQuery(api.courses.getPublic, { id }),
);

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).id);
  return { title: course?.title ?? "Không tìm thấy khóa học" };
}

export default async function CoursePage({ params }: Props) {
  const course = await getCourse((await params).id);
  if (course === null) notFound();

  return (
    <article className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <div>
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link href="/khoa-hoc" />}
        >
          <ArrowLeftIcon data-icon="inline-start" />
          Tất cả khóa học
        </Button>
      </div>
      <h1 className="text-2xl font-semibold md:text-4xl">{course.title}</h1>
      {/* Natural size and ratio; only scaled down to fit the column. */}
      {course.imageUrl && (
        <Image
          src={course.imageUrl}
          alt={course.title}
          width={1600}
          height={900}
          unoptimized
          className="h-auto w-auto max-w-full self-center rounded-xl"
        />
      )}
      <Card>
        <CardContent className="flex flex-col gap-4">
          <p className="flex items-center gap-2 text-base font-semibold">
            <CalendarDaysIcon className="size-4 shrink-0" aria-hidden />
            <span>
              <time dateTime={course.startDate}>
                {formatDate(course.startDate)}
              </time>
              {" – "}
              <time dateTime={course.endDate}>
                {formatDate(course.endDate)}
              </time>
            </span>
          </p>
          {course.timetable.length > 0 && (
            <div className="flex gap-2 text-base">
              <ClockIcon className="size-4 shrink-0" aria-hidden />
              <ul className="flex flex-col gap-1">
                {course.timetable.map((slot, index) => (
                  <li key={index}>
                    {weekdayLabel(slot.weekday)}, {slot.startTime}–
                    {slot.endTime}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
      <RichText value={course.details} />
      <a
        href={links[0].url}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ size: "lg", className: "w-full" })}
      >
        {links[0].title}
        <ExternalLinkIcon data-icon="inline-end" />
      </a>
    </article>
  );
}
