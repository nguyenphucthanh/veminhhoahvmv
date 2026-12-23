import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Giới thiệu",
  ...pageMetadata(
    "/gioi-thieu",
    "Vẽ để kể chuyện, vẽ để loan báo Tin Mừng. Học vẽ minh họa từ căn bản tại Lớp Vẽ Minh Họa HVMV, từ nhân vật chibi đến bức tranh trọn vẹn.",
  ),
};

const courses = [
  {
    title: "Nắm vững nền tảng",
    description:
      "Đi từ những bước căn bản nhất để có thể tự tay phác thảo và tạo hình nên một nhân vật chibi thật đáng yêu, gần gũi.",
    topics: [
      "Luyện nét, hình khối đầu",
      "Khuôn mặt, biểu cảm, kiểu tóc",
      "Khung xương, tỉ lệ nhân vật",
      "Trang phục, tư thế",
      "Phối cảnh 1 điểm tụ",
      "Tìm hiểu về sắc độ",
      "Tìm hiểu về màu cơ bản",
    ],
    image: "/class-activities/class-activities-10.webp",
    alt: "Học viên phác thảo bằng bút chì",
  },
  {
    title: "Tự tin sáng tạo",
    description:
      "Rèn luyện kỹ năng hoàn thiện từ bố cục, màu sắc cho đến khi bạn có thể tự tay vẽ nên một bức tranh minh họa trọn vẹn, mang đậm dấu ấn cá nhân để phục vụ cho các hoạt động mục vụ hay chia sẻ trên mạng xã hội.",
    topics: [
      "Kỹ thuật vẽ nhân vật, dáng người nâng cao",
      "Phối cảnh 2 - 3 điểm tụ",
      "Khung cảnh",
      "Góc nhìn",
      "Bố cục",
      "Tìm hiểu về ánh sáng và màu sắc",
      "Các công thức phối màu phổ biến",
    ],
    image: "/class-activities/class-activities-15.webp",
    alt: "Học viên hoàn thiện tranh minh họa Kinh Thánh bằng màu nước",
  },
];

const sketches = [
  {
    src: "/chibi-head-angles-1.webp",
    height: 1199,
    alt: "Phác thảo đầu nhân vật chibi ở nhiều góc quay",
  },
  {
    src: "/chibi-head-angles-2.webp",
    height: 1600,
    alt: "Khối cầu đầu chibi với các góc nhìn ngước lên và cúi xuống",
  },
  {
    src: "/chibi-ratio-1.webp",
    height: 1112,
    alt: "So sánh tỉ lệ nhân vật chibi 2, 3 và 4 đầu, nhìn chính diện",
  },
  {
    src: "/chibi-ratio-2.webp",
    height: 1112,
    alt: "So sánh tỉ lệ nhân vật chibi 2, 3 và 4 đầu, nhìn nghiêng",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl md:text-4xl font-semibold text-balance">
            Vẽ để kể chuyện,
            <br />
            vẽ để loan báo Tin Mừng
          </h1>
          <p className="text-base">
            Bạn có bao giờ ấp ủ mong muốn tự tay vẽ nên những bức tranh của
            riêng mình, nhưng lại loay hoay mãi vì chưa biết bắt đầu từ đâu?
          </p>
          <p className="text-base">
            Hay bạn từng ngập ngừng bỏ qua ý định ấy vì nghĩ rằng: “Phải có năng
            khiếu bẩm sinh thì mới có thể vẽ đẹp được”?
          </p>
        </div>
        <Image
          src="/banner-02.webp"
          width={1280}
          height={1280}
          alt="Hình minh họa nhân vật cầm cây bút chì lớn và vẫy tay chào"
          preload
          sizes="(min-width: 768px) 448px, 100vw"
          className="mx-auto h-auto w-full max-w-md"
        />
      </section>

      <section className="grid items-center gap-8 md:grid-cols-2">
        <Image
          src="/class-activities/class-activities-12.webp"
          width={1280}
          height={720}
          alt="Các học viên cùng vẽ trong lớp"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full rounded-lg"
        />
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-semibold text-balance">
            Hội họa không phải là “đặc quyền” của riêng ai
          </h2>
          <p className="text-base">
            Nếu bạn có một trái tim yêu cái đẹp và khao khát dùng nét vẽ để sẻ
            chia niềm vui, để kể những câu chuyện ý nghĩa và góp phần loan báo
            Tin Mừng, thì bạn hoàn toàn có thể bắt đầu ngay từ hôm nay.
          </p>
          <p className="text-base font-semibold">
            Đó chính là lý do Lớp vẽ minh họa tại Học Viện Mục Vụ ra đời!
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <div className="mx-auto flex max-w-2xl flex-col gap-4 text-center">
          <h2 className="text-xl font-semibold">Lộ trình gồm 2 khóa học</h2>
          <p className="text-base text-muted-foreground">
            Chúng tôi ở đây để đồng hành cùng bạn, biến những nét vẽ nguệch
            ngoạc ban đầu thành những tác phẩm tràn đầy sức sống. Với một lộ
            trình học tập nhẹ nhàng và bài bản, bạn sẽ được hướng dẫn từng bước
            một.
          </p>
        </div>
        <ol className="grid gap-4 md:grid-cols-2">
          {courses.map((course, index) => (
            <li key={course.title} className="grid">
              <Card className="pt-0">
                <Image
                  src={course.image}
                  width={1280}
                  height={720}
                  alt={course.alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full"
                />
                <CardHeader>
                  <CardDescription>Khóa {index + 1}</CardDescription>
                  <CardTitle>{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 text-base">
                  <p>{course.description}</p>
                  <ul className="flex list-disc flex-col gap-1 pl-4">
                    {course.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {sketches.map((sketch) => (
          <Image
            key={sketch.src}
            src={sketch.src}
            width={1600}
            height={sketch.height}
            alt={sketch.alt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-4/3 w-full rounded-lg object-contain"
          />
        ))}
      </div>

      <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <h2 className="text-xl font-semibold text-balance">
          Bạn không cần phải vẽ đẹp mới đến lớp
        </h2>
        <p className="text-base">
          Chỉ cần mang theo sự yêu thích và một chút kiên nhẫn. Hãy để chúng
          mình đồng hành cùng bạn trên hành trình khám phá khả năng sáng tạo và
          dùng nghệ thuật để lan tỏa những giá trị tốt đẹp nhé!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/khoa-hoc" className={buttonVariants({ size: "lg" })}>
            Xem khóa học
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <Link
            href="/lien-he"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Liên hệ
          </Link>
        </div>
      </section>
    </div>
  );
}
