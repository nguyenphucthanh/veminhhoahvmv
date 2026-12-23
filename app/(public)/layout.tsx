import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";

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
      <div className="flex flex-1 flex-col bg-[url(/bottom-bg.webp)] bg-contain bg-bottom bg-no-repeat">
        <main className="mx-auto flex w-full max-w-360 flex-1 flex-col gap-8 px-4 pt-12 pb-[20vw] md:px-6">
          {children}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
