import StarterKit from "@tiptap/starter-kit";

// Shared by the editor and the public page, so both support the same content.
export const richTextExtensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    code: false,
    codeBlock: false,
    link: { openOnClick: false, defaultProtocol: "https" },
  }),
];

// Tailwind resets heading, list and link styles, so restore them here.
export const richTextClass =
  "flex flex-col gap-2 [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-base [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6";
