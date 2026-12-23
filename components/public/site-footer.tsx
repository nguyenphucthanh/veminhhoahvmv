import Image from "next/image";
import Link from "next/link";
import { links, location, zalo } from "@/components/public/contact-info";
import { navItems, siteName, siteSlogan } from "@/components/public/nav";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    // `dark` switches the color tokens to their dark values for this subtree.
    <footer className="dark bg-emerald-950 text-foreground">
      <div className="mx-auto grid w-full max-w-360 gap-8 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-1">
          <div className="aspect-square p-4 size-20 bg-white rounded-full flex items-center justify-center">
            <Image
              src="/icon.png"
              alt=""
              width={64}
              height={64}
              className="rounded-md"
            />
          </div>
          <Link href="/" className="self-start text-xl font-semibold">
            {siteName}
          </Link>
          <p className="text-sm text-muted-foreground">{siteSlogan}</p>
        </div>
        <nav aria-label="Liên kết cuối trang">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.url}>
                <Link
                  href={item.url}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-4">
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <Separator />
          <a
            href="https://thuphapconggiao.site/"
            target="_blank"
            rel="noreferrer"
            className="self-start text-sm text-muted-foreground hover:text-foreground"
          >
            Lớp Thư Pháp Công Giáo
          </a>
        </div>
        <address className="flex flex-col gap-4 text-sm not-italic text-muted-foreground">
          <div className="flex flex-col gap-1">
            <p className="text-foreground">{location.name}</p>
            <p>{location.address}</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-foreground">{zalo.label}</p>
            <a
              href={zalo.url}
              target="_blank"
              rel="noreferrer"
              className="self-start hover:text-foreground"
            >
              {zalo.phone}
            </a>
          </div>
        </address>
      </div>
    </footer>
  );
}
