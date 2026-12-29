// Works out the contrast of every text color the site uses on every background it sits on, light and dark, straight from
// the color tokens in app/globals.css and app/ops/ops.css. Fails below WCAG AA (4.5 to 1). No browser needed.
// Usage: node scripts/contrast-check.mjs      (scripts/site-check.mjs measures the same thing on the built pages)
import { readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const block = (css, start) => { const i = css.indexOf(start); return css.slice(i, css.indexOf("\n}", i)); };
const tokens = (text) => Object.fromEntries([...text.matchAll(/--([\w-]+):\s*(\d+ \d+ \d+|#[0-9a-f]{6})\b/gi)].map(([, k, v]) =>
  [k, v[0] === "#" ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)) : v.split(" ").map(Number)]));
const over = (top, under, a) => top.map((c, i) => c * a + under[i] * (1 - a));
const lum = (rgb) => { const [r, g, b] = rgb.map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

const site = read("app/globals.css"), ops = read("app/ops/ops.css");
const THEMES = { light: tokens(block(site, ":root")), dark: tokens(block(site, '[data-theme="dark"]')) };
const OPS = { dark: tokens(block(ops, ".ops-root {")), light: tokens(block(ops, '.ops-root[data-mode="light"]')) };

let bad = 0;
const say = (name, fg, bg) => { const r = ratio(fg, bg), pass = r >= 4.5; if (!pass) bad++; console.log(`${pass ? "ok  " : "FAIL"} ${r.toFixed(2).padStart(5)}  ${name}`); };
for (const [theme, t] of Object.entries(THEMES)) {
  for (const bg of ["canvas", "surface", "surface-subtle"]) {
    for (const fg of ["ink", "ink-secondary", "ink-muted", "brand", "success", "warning", "danger"]) say(`${theme}: ${fg} on ${bg}`, t[fg], t[bg]);
    if (bg !== "surface-subtle") say(`${theme}: brand chip on ${bg}`, t.brand, over(t.brand, t[bg], 0.1));   // no chip sits on it
  }
  for (const c of ["success", "danger"]) say(`${theme}: ${c} on its own 10% tint`, t[c], over(t[c], t.surface, 0.1));
  for (const c of ["brand", "ink", "ink-secondary"]) say(`${theme}: ${c} on brand-subtle`, t[c], t["brand-subtle"]);
  say(`${theme}: button words on brand`, t["on-brand"], t.brand);
  say(`${theme}: button words on brand, hover`, t["on-brand"], t["brand-hover"]);
  say(`${theme}: 90% words on brand`, over(t["on-brand"], t.brand, 0.9), t.brand);
}
// The /ops console: its cards are see-through, so each color is measured on the lighter and the darker end behind them.
const CARD = { dark: [[[20, 60, 95], 0.55], [[6, 22, 38], 0.72]], light: [[[255, 255, 255], 0.96], [[244, 248, 252], 0.9]] };
for (const [mode, t] of Object.entries(OPS)) for (const [i, [c, a]] of CARD[mode].entries())
  for (const fg of ["hud-ink", "hud-dim", "hud-cyan", "hud-ok", "hud-warn", "hud-bad", "hud-off"]) say(`ops ${mode}: ${fg} on card, ${i ? "end" : "start"}`, t[fg], over(c, t["hud-bg-2"], a));

console.log(bad ? `${bad} pairs are below 4.5 to 1.` : "Every pair is 4.5 to 1 or better.");
process.exit(bad ? 1 : 0);
