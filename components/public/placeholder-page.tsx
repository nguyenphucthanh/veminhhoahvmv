import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <h1 className="text-2xl md:text-4xl text-center font-semibold">
        {title}
      </h1>
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Nội dung đang được cập nhật</EmptyTitle>
          <EmptyDescription>Vui lòng quay lại sau.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </>
  );
}
