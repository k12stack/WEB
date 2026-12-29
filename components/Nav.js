"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, DEMO_URL, SHOW_DEMO, SITE } from "@/lib/site";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";

const CTA = SHOW_DEMO ? { label: "Try the demo", href: DEMO_URL } : { label: "Get the code", href: SITE.githubRepoUrl };

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    // The menu belongs to a narrow window. Widened with it open, the page would stay locked with no menu in sight.
    const onWide = () => menuRef.current?.getClientRects().length || setOpen(false);
    window.addEventListener("resize", onWide);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="flex h-11 min-w-11 items-center text-fg" aria-label="K12 Stack home">
          <Logo className="h-9 w-auto" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative inline-flex h-11 items-center rounded-sm px-3 text-[15px] font-medium transition-colors ${
                isActive(item.href) ? "text-fg" : "text-fg-secondary hover:text-fg"
              }`}
            >
              {item.label}
              {isActive(item.href) && <span className="absolute inset-x-3 -bottom-[11px] h-0.5 rounded-full bg-brand" aria-hidden />}
            </Link>
          ))}
          <ThemeToggle className="ml-2" />
          <a href={CTA.href} target="_blank" rel="noreferrer" className={buttonVariants({ className: "ml-2" })}>
            {CTA.label}
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-fg hover:bg-surface-subtle"
          >
            {open ? <X size={20} strokeWidth={1.75} aria-hidden /> : <Menu size={20} strokeWidth={1.75} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas shadow-menu lg:hidden">
          <div className="wrap flex flex-col py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex h-12 items-center border-b border-line text-[17px] font-medium last:border-b-0 ${
                  isActive(item.href) ? "text-brand" : "text-fg"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a href={CTA.href} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", className: "mt-4 w-full" })}>
              {CTA.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
