import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DYP Certificate Generator",
  description: "Certificate generator for D.Y. Patil Agriculture & Technical University",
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