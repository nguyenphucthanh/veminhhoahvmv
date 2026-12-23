"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { navItems, siteName } from "@/components/public/nav";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const linkClass =
  "relative text-lg data-active:bg-transparent data-active:text-primary dark:data-active:text-yellow-500 data-active:hover:bg-transparent data-active:focus:bg-transparent hover:text-primary dark:hover:text-yellow-500 hover:bg-transparent";

// Crayon filter: rough edge (displacement) + waxy grain (noise-masked alpha).
// Region is in user space of the underline viewBox (0 0 200 16).
function CrayonDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <filter
          id="crayon"
          filterUnits="userSpaceOnUse"
          x="-10"
          y="-10"
          width="220"
          height="36"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.3"
            numOctaves="2"
            seed="3"
            result="warp"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="warp"
            scale="4"
            result="rough"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="8"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.5"
            result="mask"
          />
          <feComposite in="rough" in2="mask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

function CrayonUnderline() {
  return (
    <svg
      viewBox="0 0 200 16"
      preserveAspectRatio="none"
      aria-hidden
      className="pointer-events-none absolute left-0 -bottom-1 h-3! w-full! overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <g filter="url(#crayon)">
        <path d="M4 9 C 50 5, 100 12, 150 8 S 190 7, 196 8" strokeWidth="6" />
        <path d="M8 11 C 60 8, 120 13, 192 10" strokeWidth="4" opacity="0.7" />
      </g>
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (url: string) =>
    pathname === url || pathname.startsWith(`${url}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[url(/top-nav-bg.webp)] dark:bg-[url(/top-nav-bg-dark.webp)] min-h-20 bg-repeat-x">
      <CrayonDefs />
      <div className="mx-auto flex w-full max-w-360 items-center justify-between gap-4 px-4 pt-3 pb-5 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-semibold"
        >
          <Image src="/icon.png" alt="" width={32} height={32} />
          {siteName}
        </Link>

        <NavigationMenu className="hidden flex-none md:flex">
          <NavigationMenuList className="gap-1">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.url}>
                <NavigationMenuLink
                  active={isActive(item.url)}
                  className={linkClass}
                  render={<Link href={item.url} />}
                >
                  {item.title}
                  {isActive(item.url) && <CrayonUnderline />}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="md:hidden" />
            }
          >
            <MenuIcon />
            <span className="sr-only">Mở menu</span>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>{siteName}</SheetTitle>
            </SheetHeader>
            <NavigationMenu className="max-w-full flex-none items-stretch px-2">
              <NavigationMenuList className="flex-col items-stretch gap-1">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.url}>
                    <NavigationMenuLink
                      active={isActive(item.url)}
                      className={linkClass}
                      render={<Link href={item.url} />}
                      onClick={() => setOpen(false)}
                    >
                      {item.title}
                      {isActive(item.url) && <CrayonUnderline />}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
