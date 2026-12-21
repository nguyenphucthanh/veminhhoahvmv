import type { Metadata } from "next";
import { cn } from "cn";
import { ExternalLink } from "lucide-react";
import { links, location, zalo } from "@/components/public/contact-info";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = { title: "Liên hệ" };

const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.347308915816!2d106.70140747732474!3d10.784689289365536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752fd979e075db%3A0x8509feb01737b71f!2sSaigon%20Archdiocesan%20Pastoral%20Center!5e0!3m2!1svi!2s!4v1797843403342!5m2!1svi!2s";

export default function ContactPage() {
  return (
    <>
      <h1 className="text-2xl md:text-4xl text-center font-semibold">Liên hệ</h1>
      <div className="grid items-start gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{location.name}</CardTitle>
              <CardDescription>{location.address}</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{zalo.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={zalo.url}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                {zalo.phone}
              </a>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Liên kết</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants({ variant: link.variant }))}
                >
                  {link.title}
                  <ExternalLink />
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
        <AspectRatio
          ratio={4 / 3}
          className="overflow-hidden rounded-xl bg-muted lg:col-span-2"
        >
          <iframe
            src={mapUrl}
            title={`Bản đồ ${location.name}`}
            className="absolute inset-0 size-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </AspectRatio>
      </div>
    </>
  );
}
