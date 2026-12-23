import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { WindyField } from "@/components/public/windy-field";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      data-site="public"
      className="flex min-h-dvh flex-col pt-20 bg-[url(/page-bg.webp)] dark:bg-none dark:bg-emerald-950 bg-size-[30%] bg-repeat"
    >
      <SiteHeader />
      {/* ponytail: grass art is ~60% of image height (width/3), so pb-[20vw] keeps content above it */}
      <div className="relative flex flex-1 flex-col overflow-x-clip">
        <WindyField />
        <main className="relative mx-auto flex w-full max-w-360 flex-1 flex-col gap-8 px-4 pt-12 pb-[20vw] md:px-6">
          {children}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
