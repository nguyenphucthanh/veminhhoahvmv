import type { JSONContent } from "@tiptap/react";
import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import { richTextClass, richTextExtensions } from "@/lib/rich-text";

// Renders to React elements, so no raw HTML is injected into the page.
export function RichText({ value }: { value: string }) {
  if (!value) return null;

  let content: JSONContent;
  try {
    content = JSON.parse(value);
  } catch {
    return null;
  }

  return (
    <div className={`${richTextClass} text-base`}>
      {renderToReactElement({ content, extensions: richTextExtensions })}
    </div>
  );
}
