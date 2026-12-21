import { ClassGallery } from "@/components/public/class-gallery";
import { GoodShepherd } from "@/components/public/good-shepherd";
import { Hero } from "@/components/public/hero";
import { PatronSaint } from "@/components/public/patron-saint";
import { Teachers } from "@/components/public/teachers";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PatronSaint />
      <ClassGallery />
      <Teachers />
      <GoodShepherd />
    </>
  );
}
