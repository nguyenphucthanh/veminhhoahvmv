import type { Metadata } from "next";

export const siteName = "Lớp Vẽ Minh Họa HVMV";

// Next merges `openGraph` shallowly, so each page needs the full object.
export function pageMetadata(path: string, description: string): Metadata {
  return {
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName,
      url: path,
    },
  };
}
