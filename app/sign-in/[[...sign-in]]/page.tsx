import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đăng nhập",
  robots: { index: false },
};

export default function SignInPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4 md:p-6">
      <SignIn
        fallbackRedirectUrl="/admin"
        // Chỉ quản trị viên đăng nhập, không có trang đăng ký.
        appearance={{ elements: { footerAction: { display: "none" } } }}
      />
    </main>
  );
}
