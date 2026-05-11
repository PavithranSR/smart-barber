import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Barber",
  description: "Smart Barber booking and admin dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
