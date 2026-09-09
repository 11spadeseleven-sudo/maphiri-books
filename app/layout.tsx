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
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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