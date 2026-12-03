
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnHub | Learning Dashboard",
  description:
    "A professional learning management platform to explore courses, track progress, and grow your skills.",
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
