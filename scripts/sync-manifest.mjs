// Copies the demo's stack list into lib/manifest.snapshot.json, so the website always shows what the demo runs.
// Usage: node scripts/sync-manifest.mjs [--check]
//   --check: exits 1 and prints what differs when the committed snapshot is not what the demo serves.
// The list itself lives in k12stack/k12-stack: stacks/manifest.js. Work order 2026-12-01, task 4.
import { readFileSync, writeFileSync } from "node:fs";

const URL_ = process.env.MANIFEST_URL || "https://demo.k12stack.org/stacks/manifest.json";
const file = new URL("../lib/manifest.snapshot.json", import.meta.url);

const res = await fetch(URL_, { headers: { accept: "application/json" } });
if (!res.ok) { console.error(`Could not read ${URL_}: HTTP ${res.status}`); process.exit(2); }
const m = await res.json();
if (m.version !== 1 || !Array.isArray(m.stacks) || !m.core) { console.error(`${URL_} is not a version 1 stack manifest`); process.exit(2); }
const next = JSON.stringify(m, null, 2) + "\n";
const now = readFileSync(file, "utf8");

if (process.argv.includes("--check")) {
  if (now === next) { console.log("The website's stack list matches the demo."); process.exit(0); }
  const before = JSON.parse(now), byId = (x) => Object.fromEntries(x.stacks.map((s) => [s.id, s]));
  const a = byId(before), b = byId(m);
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (!a[id]) console.error(`  new in the demo: ${id}`);
    else if (!b[id]) console.error(`  gone from the demo: ${id}`);
    else for (const k of Object.keys(b[id])) if (JSON.stringify(a[id][k]) !== JSON.stringify(b[id][k])) console.error(`  ${id}.${k} changed`);
  }
  console.error("lib/manifest.snapshot.json is out of date with the demo. Run: node scripts/sync-manifest.mjs");
  process.exit(1);
}
if (now === next) console.log("Already up to date.");
else { writeFileSync(file, next); console.log("Updated lib/manifest.snapshot.json from " + URL_); }
