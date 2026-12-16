import type { Metadata } from "next";
import "./globals.css";

import BackToTop from "./components/BackToTop";
import MobileMenu from "./components/MobileMenu";

export const metadata: Metadata = {
  title: "Maphiri's Books | Stories for Tomorrow's Big Thinkers",
  description:
    "Discover Maphiri's books, finance journal and empowering money lessons for young readers aged 10–14.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}

        <MobileMenu />
        <BackToTop />
      </body>
    </html>
  );
}