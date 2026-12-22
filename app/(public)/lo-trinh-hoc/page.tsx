import type { Metadata } from "next";
import {
  CheckIcon,
  ClockIcon,
  ListOrderedIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Lộ trình học",
  ...pageMetadata(
    "/lo-trinh-hoc",
    "Lộ trình 3 khóa học vẽ minh họa Công Giáo: cơ bản, nâng cao và vẽ máy cơ bản.",
  ),
};

const highlights = [
  { icon: UsersIcon, text: "Giới hạn độ tuổi: 12+" },
  { icon: SparklesIcon, text: "Không cần năng khiếu" },
  { icon: ClockIcon, text: "Chỉ học tại lớp, không học online" },
  {
    icon: ListOrderedIcon,
    text: "Học tuần tự: hoàn thành khóa trước để tiếp tục khóa sau",
  },
];

const courses = [
  {
    title: "Vẽ minh họa Công Giáo cơ bản",
    available: true,
    topics: [
      "Làm quen, luyện nét – khối đầu nhân vật",
      "Khuôn mặt, biểu cảm, tóc",
      "Khung xương, tỉ lệ, khối cơ thể, đắp thịt",
      "Trang phục, ký họa dáng, động tác - tư thế nâng cao",
      "Phối cảnh 1 điểm tụ",
      "Nhân vật trong phối cảnh",
      "Tìm hiểu về sắc độ",
      "Tìm hiểu về màu cơ bản",
    ],
  },
  {
    title: "Vẽ minh họa Công Giáo nâng cao",
    available: true,
    topics: [
      "Ôn tập vẽ nhân vật chibi 3 đầu. Tư thế phức tạp và chuyển động",
      "Phối cảnh 2 điểm tụ (2VP)",
      "Phối cảnh 3 điểm tụ (3VP)",
      "Cảnh nền đơn giản",
      "Góc máy, bố cục, storyboard",
      "Tranh hoàn thiện",
      "Tìm hiểu về ánh sáng và màu sắc",
      "Các công thức phối màu phổ biến",
    ],
  },
  {
    title: "Vẽ máy cơ bản",
    available: false,
    topics: [
      "Làm quen Procreate & Tư duy hình khối",
      "Giải phẫu Chibi (2.5–3 đầu) & Gương mặt",
      "Dáng người, Trang phục & Phụ kiện",
      "Nghệ thuật đi nét (Line Art)",
      "Phối màu & Tô màu phẳng (Flat Color)",
      "Cel Shading & Hoàn thiện nhân vật",
      "Ý tưởng, Bố cục & Phác thảo dự án cuối khóa",
      "Hoàn thiện Background–Foreground",
      "Sắc độ & Ánh sáng (Value & Lighting)",
      "Lý thuyết Màu sắc & Công thức phối màu",
      "Làm chủ Blending Mode trong Digital Painting",
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      <h1 className="text-center text-2xl font-semibold">Lộ trình học</h1>

      <Card>
        <CardHeader>
          <CardTitle>Điều cần biết</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-2 text-base">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="size-4" />
                {text}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <ol className="flex flex-col">
        {courses.map((course, index) => (
          <li
            key={course.title}
            className={`grid grid-cols-[auto_1fr] gap-4 ${index < courses.length - 1 ? "pb-8" : ""}`}
          >
            <div className="flex flex-col items-center">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {index + 1}
              </span>
              {index < courses.length - 1 && (
                <span className="w-px flex-1 bg-border" />
              )}
            </div>
            <Card>
              <CardHeader>
                <CardDescription>Khóa {index + 1}</CardDescription>
                <CardTitle>{course.title}</CardTitle>
                <div>
                  <Badge variant={course.available ? "default" : "outline"}>
                    {course.available ? "Đang mở" : "Dự kiến trong hè 2027"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2 text-base">
                  {course.topics.map((topic) => (
                    <li key={topic} className="flex gap-2">
                      <CheckIcon className="mt-1 size-4 shrink-0 text-muted-foreground" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
}
