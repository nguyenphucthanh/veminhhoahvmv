"use client";

import { useState } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  BoldIcon,
  Heading2Icon,
  Heading3Icon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  ListOrderedIcon,
  UnderlineIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Toggle } from "@/components/ui/toggle";

// Tailwind resets heading, list and link styles, so restore them here.
const contentClass =
  "flex min-h-48 flex-col gap-2 rounded-lg border border-input px-2 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-base [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6";

export function RichTextEditor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [linkOpen, setLinkOpen] = useState(false);
  const [url, setUrl] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
    ],
    content: value ? JSON.parse(value) : "",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: contentClass,
        role: "textbox",
        "aria-label": label,
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor }) =>
      onChange(editor.isEmpty ? "" : JSON.stringify(editor.getJSON())),
  });

  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      h2: editor?.isActive("heading", { level: 2 }) ?? false,
      h3: editor?.isActive("heading", { level: 3 }) ?? false,
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      underline: editor?.isActive("underline") ?? false,
      bulletList: editor?.isActive("bulletList") ?? false,
      orderedList: editor?.isActive("orderedList") ?? false,
      link: editor?.isActive("link") ?? false,
    }),
  });

  if (!editor || !active) return null;

  const chain = () => editor.chain().focus();
  const tools = [
    {
      label: "Tiêu đề lớn",
      icon: Heading2Icon,
      pressed: active.h2,
      run: () => chain().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Tiêu đề nhỏ",
      icon: Heading3Icon,
      pressed: active.h3,
      run: () => chain().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "In đậm",
      icon: BoldIcon,
      pressed: active.bold,
      run: () => chain().toggleBold().run(),
    },
    {
      label: "In nghiêng",
      icon: ItalicIcon,
      pressed: active.italic,
      run: () => chain().toggleItalic().run(),
    },
    {
      label: "Gạch chân",
      icon: UnderlineIcon,
      pressed: active.underline,
      run: () => chain().toggleUnderline().run(),
    },
    {
      label: "Danh sách chấm",
      icon: ListIcon,
      pressed: active.bulletList,
      run: () => chain().toggleBulletList().run(),
    },
    {
      label: "Danh sách số",
      icon: ListOrderedIcon,
      pressed: active.orderedList,
      run: () => chain().toggleOrderedList().run(),
    },
  ];

  function applyLink() {
    const href = url.trim();
    const range = chain().extendMarkRange("link");
    if (!href) range.unsetLink().run();
    else {
      const full = /^(https?:|mailto:|tel:)/i.test(href)
        ? href
        : `https://${href}`;
      if (editor!.state.selection.empty && !active!.link) {
        chain()
          .insertContent({
            type: "text",
            text: href,
            marks: [{ type: "link", attrs: { href: full } }],
          })
          .run();
      } else range.setLink({ href: full }).run();
    }
    setLinkOpen(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1">
        {tools.map((tool) => (
          <Toggle
            key={tool.label}
            aria-label={tool.label}
            title={tool.label}
            pressed={tool.pressed}
            onPressedChange={tool.run}
          >
            <tool.icon />
          </Toggle>
        ))}
        <Popover
          open={linkOpen}
          onOpenChange={(open) => {
            if (open) setUrl(editor.getAttributes("link").href ?? "");
            setLinkOpen(open);
          }}
        >
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant={active.link ? "secondary" : "ghost"}
                size="icon"
                aria-label="Liên kết"
                title="Liên kết"
              />
            }
          >
            <LinkIcon />
          </PopoverTrigger>
          <PopoverContent align="start">
            <Input
              aria-label="Địa chỉ liên kết"
              placeholder="https://"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                event.preventDefault();
                applyLink();
              }}
            />
            <Button type="button" onClick={applyLink}>
              Áp dụng
            </Button>
          </PopoverContent>
        </Popover>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
