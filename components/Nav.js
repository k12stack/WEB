"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-ink-950/80 border-b border-[var(--hairline)]"
          : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex items-center justify-between h-[72px]">
        <Link href="/" className="flex items-center gap-2.5 group">
          <Logo />
          <span className="font-display text-lg font-bold tracking-tight">
            K12<span className="text-accent">Stack</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-[0.95rem] transition-colors ${
                  active
                    ? "text-steel-100 bg-white/5"
                    : "text-steel-300 hover:text-steel-100 hover:bg-white/[0.04]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a href={SITE.githubOrgUrl} target="_blank" rel="noreferrer" className="btn btn-ghost ml-2 !py-2 !px-4 text-sm">
            GitHub
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2 text-steel-200"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <>
                <path d="M4 7h16" strokeLinecap="round" />
                <path d="M4 12h16" strokeLinecap="round" />
                <path d="M4 17h16" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[var(--hairline)] bg-ink-950/95 backdrop-blur-xl">
          <div className="wrap py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-3 rounded-lg text-steel-200 hover:bg-white/5 text-lg"
              >
                {item.label}
              </Link>
            ))}
            <a href={SITE.githubOrgUrl} target="_blank" rel="noreferrer" className="btn btn-ghost mt-2 justify-center">
              View on GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7CC4FF" />
          <stop offset="1" stopColor="#2E7BE0" />
        </linearGradient>
      </defs>
      <path d="M16 3l11 6-11 6L5 9l11-6z" fill="url(#lg)" opacity="0.95" />
      <path d="M5 15l11 6 11-6" stroke="#9AA7B8" strokeWidth="1.6" fill="none" opacity="0.8" />
      <path d="M5 21l11 6 11-6" stroke="#4D9FFF" strokeWidth="1.6" fill="none" />
    </svg>
  );
}
