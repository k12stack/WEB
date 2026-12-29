"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

// Light is the default. The choice is stored in localStorage and applied
// before paint by the script in app/layout.js. The page has two of these, one for
// a wide window and one for a narrow one, so each follows the page's own theme
// and neither is left showing the wrong icon after the other is pressed.
export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    read();
    const watch = new MutationObserver(read);
    watch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watch.disconnect();
  }, []);

  // Carry the current theme into the demo and the app so the hand-off looks seamless.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="https://demo.k12stack.org"], a[href^="https://app.k12stack.org"]');
      if (!a) return;
      try {
        const url = new URL(a.href);
        url.searchParams.set("theme", document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
        a.href = url.toString();
      } catch (err) {}
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  }

  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-sm text-fg-secondary transition-colors hover:bg-surface-subtle hover:text-fg ${className}`}
    >
      {isDark ? <Sun size={18} strokeWidth={1.75} aria-hidden="true" /> : <Moon size={18} strokeWidth={1.75} aria-hidden="true" />}
    </button>
  );
}
