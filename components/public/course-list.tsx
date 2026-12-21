import Image from "next/image";
import Link from "next/link";
import type { FunctionReturnType } from "convex/server";
import { CalendarDaysIcon, ClockIcon } from "lucide-react";
import type { api } from "@/convex/_generated/api";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, weekdayLabel } from "@/lib/course";

type Course = FunctionReturnType<
  typeof api.courses.listPublic
>["current"][number];

export function CourseList({
  title,
  courses,
}: {
  title: string;
  courses: Course[];
}) {
  if (courses.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="flex flex-col gap-4">
        {courses.map((course) => (
          <li key={course._id}>
            <Link
              href={`/khoa-hoc/${course._id}`}
              className="group block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Card>
                <CardContent className="flex flex-col gap-4 sm:flex-row">
                  {course.imageUrl && (
                    <Image
                      src={course.imageUrl}
                      alt=""
                      width={192}
                      height={128}
                      unoptimized
                      className="h-auto w-full shrink-0 self-start rounded-lg sm:w-48"
                    />
                  )}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-semibold text-primary underline-offset-4 group-hover:underline">
                      {course.title}
                    </h3>
                    <p className="flex items-center gap-2 text-base font-semibold">
                      <CalendarDaysIcon
                        className="size-4 shrink-0"
                        aria-hidden
                      />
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
                      <div className="flex gap-2 text-sm text-muted-foreground">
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
                  </div>
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
