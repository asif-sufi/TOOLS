"use client";

import Link from "next/link";
import { useTheme } from "next-themes";

export function SiteNav() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="font-semibold">Asif Security</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/writeups">Writeups</Link>
          <Link href="/contact">Contact</Link>
          <button aria-label="Toggle theme" className="rounded-xl border px-3 py-1" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Theme</button>
        </div>
      </nav>
    </header>
  );
}
