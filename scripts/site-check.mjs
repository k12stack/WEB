// Opens the built site in Chromium and fails when a visitor would see something broken.
// Usage: npm run build && node scripts/site-check.mjs      (Playwright comes from CI: npm install --no-save playwright@1)
// Every page, light and dark, at a desktop and a phone size:
//   nothing runs past the side of the screen, no picture is missing, no window is cut off on the left,
//   and all text is there and readable, also straight after jumping to the end of the page.
// Then: every link inside the site answers, titles differ, each picture sits with its own stack, the job counts agree,
// and a job board or an operations console that doesn't answer says so.
// The job board is a stand-in served from here, so the check never depends on the live database.
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

let checks = 0;
const ok = (cond, msg, more = "") => {
  if (cond) { checks++; return true; }
  console.error(`FAIL - ${msg}${more ? `\n       ${more}` : ""}`);
  process.exitCode = 1;
  return false;
};

// ---------------------------------------------------------------- a job board with one job kept to the district's page
const job = (n, title, listing) => ({ job_no: `J-2026-000${n}`, title, listing, district: "Demo ISD", district_slug: "demo", sample: true, open: true, category: "Teaching",
  employment_type: "Full time", campus: "Riverbend Elementary", city: "Cedar Springs", state: "TX", pay: "$60,000 a year", summary: "A made-up job.", posted: "2026-12-01", found: true, attachments: ["Resume"], questions: [] });
const JOBS = [job(1, "Bus Driver", "Global"), job(2, "Science Teacher", "Global"), job(3, "Counselor", "Global"), job(4, "Paraprofessional", "District")];
let boardDown = false;
const board = createServer((req, res) => {
  let body = "";
  req.on("data", (d) => (body += d));
  req.on("end", () => {
    const send = (code, x) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(x)); };
    if (boardDown) return send(503, { code: "PGRST002", message: "Could not query the database for the schema cache. Retrying." });
    const p = body ? JSON.parse(body) : {}, fn = req.url.split("/").pop();
    const mine = JOBS.filter((j) => (p.p_district || j.listing === "Global") && (!p.p_q || j.title.toLowerCase().includes(p.p_q.toLowerCase())));
    if (fn === "public_districts") return send(200, [{ slug: "demo", name: "Demo ISD", jobs: JOBS.length, sample: true, city: "Cedar Springs", state: "TX", color: "#1F4E79" }]);
    if (fn === "public_jobs") return send(200, { total: mine.length, jobs: mine, facets: { categories: { Teaching: mine.length }, types: { "Full time": mine.length }, districts: [{ slug: "demo", name: "Demo ISD", sample: true, jobs: mine.length }] } });
    if (fn === "public_job") return send(200, JOBS.find((j) => j.job_no === p.p_job_no) || { found: false });
    return send(404, { message: "not in the stand-in: " + fn });
  });
}).listen(0);
const port = 3900 + (process.pid % 90), base = `http://127.0.0.1:${port}`;
const site = spawn("npx", ["next", "start", "-p", String(port)], { env: { ...process.env, SUPABASE_URL: `http://127.0.0.1:${board.address().port}`, SUPABASE_PUBLISHABLE_KEY: "stand-in" }, stdio: ["ignore", "pipe", "pipe"], detached: true });
let log = ""; site.stdout.on("data", (d) => (log += d)); site.stderr.on("data", (d) => (log += d));
const stop = () => { try { process.kill(-site.pid); } catch { /* gone */ } board.close(); };
process.on("uncaughtException", (e) => { console.error(e); stop(); process.exit(1); });
for (let i = 0; ; i++) {
  try { if ((await fetch(base + "/terms")).ok) break; } catch { /* starting */ }
  if (i > 60) { console.error("The site did not start.\n" + log); stop(); process.exit(1); }
  await new Promise((r) => setTimeout(r, 500));
}

// ---------------------------------------------------------------- what a page is measured by, inside the browser
const measure = () => {
  const rgb = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) || [0, 0, 0, 0]; return { r: m[0], g: m[1], b: m[2], a: m[3] ?? 1 }; };
  const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const lum = ({ r, g, b }) => { const c = [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const faint = [], poor = [], seen = new Set();
  const walk = document.createTreeWalker(document.querySelector("main") || document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const text = walk.currentNode.textContent.trim(), el = walk.currentNode.parentElement;
    if (!text || seen.has(el) || el.closest("script, style, noscript, option, [aria-hidden=true], .sr-only, :disabled")) continue;
    seen.add(el);
    const s = getComputedStyle(el);
    if (s.overflow === "hidden" && el.getBoundingClientRect().height < 8) continue;   // a folded part of a list, opened by its heading
    if (s.visibility !== "visible" || !el.getClientRects().length) continue;
    let seeThrough = 1; const behind = [];
    for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e); seeThrough *= +c.opacity; const b = rgb(c.backgroundColor); if (b.a) behind.push(b); }
    if (seeThrough < 0.5) { faint.push(`${text.slice(0, 60)} (${seeThrough.toFixed(2)})`); continue; }
    const bg = behind.reverse().reduce((under, b) => over(b, under), { r: 255, g: 255, b: 255, a: 1 });
    const ink = rgb(s.color), fg = over({ ...ink, a: ink.a * seeThrough }, bg);
    const [hi, lo] = [lum(fg), lum(bg)].sort((a, b) => b - a), ratio = (hi + 0.05) / (lo + 0.05), px = parseFloat(s.fontSize);
    if (ratio < (px >= 24 || (px >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5)) poor.push(`${text.slice(0, 50)} (${ratio.toFixed(2)} to 1, ${s.color})`);
  }
  return { faint, poor, wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    missing: [...document.images].filter((i) => i.complete && i.src && !i.naturalWidth).map((i) => i.src),
    cut: [...document.querySelectorAll(".shadow-window")].filter((w) => w.getClientRects().length && w.getBoundingClientRect().left < 0).map((w) => `${w.querySelector("img")?.alt.slice(0, 40)} at ${w.getBoundingClientRect().left}`) };
};

const browser = await chromium.launch();
const open = async (theme, width, height, extra = {}) => {
  const ctx = await browser.newContext({ viewport: { width, height }, ...extra });
  await ctx.addInitScript((t) => { try { localStorage.setItem("theme", t); localStorage.setItem("ops-mode", t); } catch { /* none */ } }, theme);
  return ctx;
};
const PAGES = ["/", "/stacks", "/jobs", "/jobs/districts", "/jobs/demo", "/jobs/demo/J-2026-0004", "/tools", "/tools/software-cost", "/tools/procurement", "/tools/public-information",
  "/tools/resources", "/community", "/about", "/contact", "/terms", "/privacy"];
const SIZES = [["desktop", 1440, 900], ["phone", 390, 844]];

// ---------------------------------------------------------------- every page, both themes, both sizes, four at a time
const links = new Map(), titles = new Map();
await Promise.all(SIZES.flatMap(([size, w, h]) => ["light", "dark"].map(async (theme) => {
  const ctx = await open(theme, w, h), page = await ctx.newPage(), errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  for (const path of PAGES) {
    const at = `${path}, ${size}, ${theme}`; errors.length = 0;
    await page.goto(base + path, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 5000))]));
    if (path === "/") {   // straight to the end, as the End key does, without passing anything on the way
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      await page.waitForTimeout(1300);   // the first screen's own entrance, once, on load
      const m = await page.evaluate(measure);
      ok(!m.faint.length, `${at}: all text is there right after a jump to the end`, m.faint.slice(0, 5).join(" | "));
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 30)); } });
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
    const m = await page.evaluate(measure);
    ok(m.wide <= 0, `${at}: nothing runs past the side of the screen`, `${m.wide}px too wide`);
    ok(!m.missing.length, `${at}: every picture loads`, m.missing.join(" "));
    ok(!m.cut.length, `${at}: no window is cut off on the left`, m.cut.join(" | "));
    ok(!m.faint.length, `${at}: no text is stuck hidden`, m.faint.slice(0, 5).join(" | "));
    ok(!m.poor.length, `${at}: text can be read`, m.poor.slice(0, 8).join(" | "));
    ok(!errors.length, `${at}: no errors`, errors.slice(0, 4).join(" | "));
    if (size === "desktop" && theme === "light") {
      titles.set(path, await page.title());
      for (const href of await page.$$eval("a[href]", (as) => as.map((a) => a.href))) if (!links.has(href)) links.set(href, path);
    }
  }
  await ctx.close();
})));

// ---------------------------------------------------------------- links and titles
const inside = [...links].filter(([h]) => h.startsWith(base)).map(([h, from]) => [h.split("#")[0], from]);
await Promise.all([...new Map(inside)].map(async ([href, from]) => { const r = await fetch(href, { redirect: "follow" }); ok(r.status < 400, `${href.replace(base, "")} answers`, `HTTP ${r.status}, linked from ${from}`); }));
for (const [path, t] of titles) ok(t && (t.match(/K12 Stack/g) || []).length <= 1, `${path}: its title names K12 Stack once`, t);
ok(new Set(titles.values()).size === titles.size, "every page has its own title", [...titles].map((x) => x.join(": ")).join(" | "));
for (const [href, from] of links) ok(/^(https?:|mailto:|tel:)/.test(href) && !/undefined|null|\.example\b/.test(href), `a link on ${from} goes somewhere`, href);

// ---------------------------------------------------------------- the home page's own parts
const LIVE = JSON.parse(readFileSync(new URL("../lib/manifest.snapshot.json", import.meta.url))).stacks.filter((s) => s.status === "live");
await Promise.all([1040, 1100, 1280, 1366, 1920].map(async (w) => {
  const ctx = await open("dark", w, 850), page = await ctx.newPage();
  await page.goto(base + "/");
  const m = await page.evaluate(measure);
  ok(!m.cut.length && m.wide <= 0, `the home page fits at ${w} wide`, m.cut.join(" | "));
  await ctx.close();
}));
{
  const ctx = await open("dark", 1440, 900), page = await ctx.newPage();
  await page.goto(base + "/");
  const cards = await page.$$eval("[data-stack]", (xs) => xs.map((x) => ({ id: x.dataset.stack, words: x.innerText.trim().length, img: x.querySelector("img")?.getAttribute("src") || null, wide: x.getBoundingClientRect().width / x.parentElement.getBoundingClientRect().width })));
  ok(cards.length === LIVE.length - 4, `the ${LIVE.length - 4} other live stacks are listed`, String(cards.length));
  ok(cards.every((c) => c.words > 40), "no stack in the list is empty");
  const PICTURE = { facility_rentals: "facility-rentals", campus: "employee", learning: "teaching-and-learning", student_records: "student-records", technology: "information-technology" };
  for (const c of cards) ok(PICTURE[c.id] ? decodeURIComponent(c.img || "").includes(PICTURE[c.id]) && c.wide > 0.95 : !c.img, `${c.id}: the picture is its own, alone on its row`, `${c.img}`);
  // The figures under Human resources count up and end on their real values
  const fig = page.locator("section", { hasText: "Know who's certified before the first bell." }).locator(".tabular");
  await fig.first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(2200);
  const said = await fig.evaluateAll((xs) => xs.map((x) => [x.querySelector("[aria-hidden]").textContent, x.querySelector(".sr-only").textContent]));
  ok(said.length === 2 && said.every(([a, b]) => a === b && +a > 0), "the figures finish counting", JSON.stringify(said));
  await ctx.close();
  const still = await open("dark", 1440, 900, { reducedMotion: "reduce" }), p2 = await still.newPage();
  await p2.goto(base + "/");
  await p2.waitForTimeout(300);
  ok(await p2.$$eval(".k-reveal, .k-drop", (xs) => xs.every((x) => getComputedStyle(x).transform === "none")), "with reduced motion on, nothing waits to move");
  await still.close();
}

// ---------------------------------------------------------------- the job counts, and things that don't answer
{
  const ctx = await open("light", 1440, 900), page = await ctx.newPage();
  await page.goto(base + "/jobs");
  const all = await page.innerText("main");
  ok(/3 sample jobs/.test(all) && /1 more sample job on\s+its own page only/.test(all), "/jobs counts its own list and says where the rest are");
  await page.goto(base + "/jobs/demo");
  ok(/4 sample jobs/.test(await page.innerText("main")), "/jobs/demo counts all four");
  boardDown = true;
  await page.goto(base + "/jobs?q=nothingcached");
  ok(/isn.t answering right now/.test(await page.innerText("main")) && !/No jobs match/.test(await page.innerText("main")), "a board that is down is not an empty board");
  await page.goto(base + "/jobs/demo/J-2026-0009");
  ok(/isn.t answering right now/.test(await page.innerText("main")), "a board that is down is not a missing job");
  boardDown = false;
  await page.route("**/api/ops/data*", () => {});   // never answers
  await page.goto(base + "/ops");
  ok(await page.getByText("Loading usage").isVisible(), "/ops says it is loading");
  await page.getByText("Usage is taking too long to load.").waitFor({ timeout: 20000 }).catch(() => {});
  ok(await page.getByText("Usage unavailable").isVisible() && await page.getByRole("button", { name: "Try again" }).isVisible(), "/ops gives up after 15 seconds and offers to try again");
  await ctx.close();
}
// ---------------------------------------------------------------- one theme, whichever button is showing
{
  const ctx = await open("light", 1440, 900), page = await ctx.newPage();
  await page.goto(base + "/about");
  const button = () => page.locator("header button[aria-label^='Switch to']:visible"), says = () => button().getAttribute("aria-label");
  const is = () => page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  await button().click();
  ok(await is() === "dark" && await says() === "Switch to light mode", "the wide theme button turns the page dark and says so");
  await page.setViewportSize({ width: 390, height: 844 });
  ok(await says() === "Switch to light mode", "narrowed, the other theme button agrees", await says());
  await button().click();
  ok(await is() === "light", "and one press turns it light", await is());
  await page.setViewportSize({ width: 1440, height: 900 });
  ok(await says() === "Switch to dark mode", "widened again, the first button agrees", await says());
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(100);
  ok(await page.evaluate(() => getComputedStyle(document.body).overflow) !== "hidden", "a phone menu left open doesn't lock the page when the window is widened");
  await ctx.close();
}
await browser.close();
stop();
console.log(process.exitCode ? "The site check found problems." : `The site check passed: ${checks} checks.`);
process.exit(process.exitCode || 0);
