import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div data-site="public" className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-360 flex-1 flex-col gap-8 px-4 md:px-6 py-12">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
