"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { label: "Our Story", href: "/#story" },
  { label: "Books", href: "/books" },
  { label: "Author", href: "/author" },
  { label: "Money Moves", href: "/#money" },
  { label: "Gallery", href: "/gallery" },
  { label: "Foundation", href: "/foundation" },
  { label: "Contact", href: "/contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/#story" || href === "/#money") {
      return pathname === "/";
    }

    return pathname === href;
  };

  return (
    <>
      <button
        className={`mobile-menu-trigger ${open ? "is-open" : ""}`}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-menu-drawer"
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>

      <button
        className={`mobile-menu-overlay ${open ? "is-open" : ""}`}
        type="button"
        aria-label="Close navigation"
        onClick={() => setOpen(false)}
      />

      <aside
        id="mobile-menu-drawer"
        className={`mobile-menu-drawer ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-menu-header">
          <a
            className="wordmark mobile-menu-wordmark"
            href="/"
            onClick={() => setOpen(false)}
          >
            <span className="wordmark-main">Maphiri</span>
            <span className="wordmark-sub">BOOKS</span>
          </a>

          <button
            className="mobile-menu-close"
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="mobile-menu-nav" aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "is-active" : ""}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-menu-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>{link.label}</span>

              <span className="mobile-menu-arrow">↗</span>
            </a>
          ))}
        </nav>

        <div className="mobile-menu-footer">
          <a
            className="mobile-menu-shop"
            href="/books"
            onClick={() => setOpen(false)}
          >
            Shop the books
            <span>→</span>
          </a>

          <p>
            Stories, lessons and tools for young changemakers.
          </p>
        </div>
      </aside>
    </>
  );
}