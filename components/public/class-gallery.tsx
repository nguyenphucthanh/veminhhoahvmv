import { ImageGallery } from "@/components/shared/image-gallery";

const images = Array.from({ length: 16 }, (_, i) => ({
  src: `/class-activities/class-activities-${String(i + 1).padStart(2, "0")}.jpeg`,
  alt: `Hình ảnh lớp vẽ minh họa ${i + 1}`,
  width: 1280,
  height: 720,
}));

export function ClassGallery() {
  return (
    <section className="flex flex-col gap-8 py-12">
      <h2 className="text-center text-3xl font-semibold">
        Hình ảnh lớp vẽ minh họa
      </h2>
      <ImageGallery images={images} />
    </section>
  );
}
