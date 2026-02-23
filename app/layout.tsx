import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tomo",
  description: "AI texting assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
