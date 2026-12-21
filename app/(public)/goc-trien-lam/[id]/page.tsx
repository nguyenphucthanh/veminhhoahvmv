import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { fetchQuery } from "convex/nextjs";
import { ArrowLeftIcon } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { WorkImages } from "@/components/public/work-images";
import { Button } from "@/components/ui/button";

// The page and its title need the same work; fetch it once per request.
const getWork = cache((id: string) => fetchQuery(api.works.getPublic, { id }));

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = await getWork((await params).id);
  return { title: work?.title ?? "Không tìm thấy tác phẩm" };
}

export default async function WorkPage({ params }: Props) {
  const work = await getWork((await params).id);
  if (work === null) notFound();

  const images = work.images.flatMap(
    ({ url, thumbnailUrl, width, height }, index) =>
      url
        ? [
            {
              src: url,
              thumbnail: thumbnailUrl ?? url,
              alt: `${work.title} – ảnh ${index + 1}`,
              width,
              height,
            },
          ]
        : [],
  );

  return (
    <article className="flex flex-col gap-8">
      <div>
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link href="/goc-trien-lam" />}
        >
          <ArrowLeftIcon data-icon="inline-start" />
          Góc triển lãm
        </Button>
      </div>
      <header className="flex flex-col gap-1 text-center">
        <h1 className="text-2xl font-semibold md:text-4xl">{work.title}</h1>
        <p className="text-base text-muted-foreground">
          Tác giả: {work.authorName}
        </p>
      </header>
      <WorkImages images={images} />
    </article>
  );
}
