"use client";

import { useEffect, useState } from "react";
import { basicInfo, socials } from "@/data/profile";
import ThemeToggle from "@/components/ThemeToggle";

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
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur" style={{ paddingInline: "var(--margin-outer)" }}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6">
        <a href="#top" className="inline-flex min-h-11 items-center font-mono text-[15px] hover:text-accent">
          <span aria-hidden className="mr-1.5 text-accent">~/</span>
          {basicInfo.name}
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-md px-3 py-2 font-mono text-sm text-muted hover:bg-surface hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="ml-1">
              <ThemeToggle className="size-10" />
            </li>
            <li className="ml-1">
              <a
                href={socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-accent px-3.5 py-2 font-mono text-sm text-accent hover:bg-accent hover:text-bg"
              >
                Resume (PDF)
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="min-h-11 rounded-md border border-line px-3.5 font-mono text-sm hover:border-accent md:hidden"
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
                  className="flex min-h-12 items-center border-b border-line font-mono text-base hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <ThemeToggle />
            </li>
            <li>
              <a
                href={socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-12 items-center justify-center rounded-md border border-accent font-mono text-sm text-accent hover:bg-accent hover:text-bg"
              >
                Resume (PDF)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
