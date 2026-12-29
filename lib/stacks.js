import M from "./manifest.snapshot.json";
import { DEMO_URL } from "./site";

// ============================================================
//  THE STACKVERSE
//  Everything here comes from lib/manifest.snapshot.json, a copy of the stack list the demo serves
//  (demo.k12stack.org/stacks/manifest.json, from k12stack/k12-stack: stacks/manifest.js).
//  Don't type a stack name, status or count anywhere on the site: read it from here.
//  scripts/sync-manifest.mjs refreshes the copy; CI fails on main when it is stale.
//  The site names no owner for a stack: each district decides who runs it.
// ============================================================

// Open a stack in the live demo (a synthetic district)
export const demoLink = (id) => `${DEMO_URL}/#/${id}`;

export const CORE = { ...M.core, live: true, roles: M.core.demoRoles };
export const GROUPS = M.groups;
export const STACKS = M.stacks.map((s) => ({ ...s, live: s.status === "live", roles: s.demoRoles }));

export const liveStacks = () => STACKS.filter((s) => s.live);
export const comingStacks = () => STACKS.filter((s) => !s.live);
export const stacksIn = (group) => STACKS.filter((s) => s.group === group);

// A stack's short name for running text: "Work Order Stack" -> "Work Order"
export const shortName = (s) => s.name.replace(/ Stack$/, "");
// A small count in words, for running text: 4 -> "four"
export const numberWord = (n) => ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || String(n);
// "a, b and c"
export const listOf = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
