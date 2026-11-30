"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

// The console is dark unless this browser chose light. The choice is applied before paint by app/ops/layout.js.
export default function ModeToggle() {
  const [mode, setMode] = useState("dark");
  useEffect(() => { setMode(document.getElementById("ops-root")?.dataset.mode === "light" ? "light" : "dark"); }, []);
  const flip = () => {
    const next = mode === "dark" ? "light" : "dark";
    const root = document.getElementById("ops-root");
    if (root) root.dataset.mode = next;
    try { localStorage.setItem("ops-mode", next); } catch (err) {}
    setMode(next);
  };
  return (
    <button type="button" className="ops-btn ops-btn-icon" onClick={flip} aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={mode === "dark" ? "Light mode" : "Dark mode"}>
      {mode === "dark" ? <Sun strokeWidth={1.75} aria-hidden="true" /> : <Moon strokeWidth={1.75} aria-hidden="true" />}
    </button>
  );
}
