import { UserButton } from "@clerk/nextjs";
import { PageTitle } from "@/components/admin/page-title";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b">
      <div className="flex w-full items-center gap-2 px-4 md:px-6">
        <SidebarTrigger />
        <Separator
          orientation="vertical"
          className="h-4 data-vertical:self-auto"
        />
        <PageTitle />
        <div className="ml-auto flex items-center">
          <UserButton />
        </div>
      </div>
    </header>
  );
}
