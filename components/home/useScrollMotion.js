"use client";

import { useEffect, useRef, useState } from "react";

// Small, dependency-free motion helpers for the homepage. Scroll work happens
// in one requestAnimationFrame per frame and writes styles directly, so React
// does not re-render while the page scrolls.

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

// Progress (0 to 1) of an element through the viewport.
// from/to are [targetEdge, viewportLine]: targetEdge 0 = top of the element,
// 1 = bottom; viewportLine 0 = top of the viewport, 1 = bottom.
// [[0, 0], [1, 0]]  element top reaches viewport top -> element bottom reaches viewport top
// [[0, 1], [1, 0]]  element enters at the bottom -> leaves at the top
export function useScrollProgress(ref, onProgress, from = [0, 0], to = [1, 0], enabled = true) {
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = (to[0] - from[0]) * r.height + (from[1] - to[1]) * vh;
      const p = span === 0 ? 0 : (from[1] * vh - (r.top + from[0] * r.height)) / span;
      cb.current(Math.min(1, Math.max(0, p)));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, enabled, from[0], from[1], to[0], to[1]]);
}

// True once the element has been reached: `amount` of it is on screen, or the reader is already past it (the End key,
// a link to a place further down). The root reaches far above the window, so what was jumped over counts as reached.
export function useInView(ref, amount = 0.3) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: amount, rootMargin: "1000000px 0px 0px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, inView]);
  return inView;
}
