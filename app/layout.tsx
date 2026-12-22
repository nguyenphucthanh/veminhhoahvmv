import type { Metadata } from "next";
import { Momo_Trust_Display, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import { ClerkProvider } from "@clerk/nextjs";
import { viVN } from "@clerk/localizations";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "vietnamese"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "vietnamese"],
});

const momoTrustDisplay = Momo_Trust_Display({
  variable: "--font-momo-trust-display",
  weight: "400",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: {
    default: "Lớp Vẽ Minh Họa HVMV",
    template: "%s | Lớp Vẽ Minh Họa HVMV",
  },
  description: "Với một cây bút chì, bạn đã có thể bắt đầu vẽ",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} ${momoTrustDisplay.variable}`}
    >
      <body className="antialiased">
        <ClerkProvider dynamic localization={viVN} afterSignOutUrl="/">
          <ConvexClientProvider>{children}</ConvexClientProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
