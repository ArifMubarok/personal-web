"use client";

import { useEffect, useState } from "react";
import { basicInfo, socials } from "@/data/profile";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg" style={{ paddingInline: "var(--margin-outer)" }}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6">
        <a href="#top" className="inline-flex min-h-11 items-center font-serif text-lg font-semibold tracking-tight hover:text-accent">
          {basicInfo.name}
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-md px-3 py-2 text-[15px] text-muted hover:bg-surface hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a
                href={socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-ink px-3.5 py-2 text-[15px] font-normal hover:bg-ink hover:text-white"
              >
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="min-h-11 rounded-md border border-line px-3.5 text-[15px] font-medium hover:border-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="border-t border-line pb-4 md:hidden">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-line text-lg hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-12 items-center justify-center rounded-md border border-ink text-base font-normal hover:bg-ink hover:text-white"
              >
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
