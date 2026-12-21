export default function ServerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-4 md:p-6">
      {children}
    </main>
  );
}
