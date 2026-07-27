import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARMOR-X",
  description: "Armored Vehicle Digital Twin Operations Platform",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
