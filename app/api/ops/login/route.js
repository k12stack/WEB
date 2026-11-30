import { NextResponse } from "next/server";
import { COOKIE, SESSION_HOURS, keyMatches, makeSession } from "@/lib/ops/auth";

export const dynamic = "force-dynamic";

// Best-effort slowdown. Each server instance keeps its own count, so this is a speed bump, not a lock.
const tries = new Map();
const WINDOW = 15 * 60_000;
const MAX = 8;

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const t = tries.get(ip);
  if (t && now - t.first < WINDOW && t.n >= MAX) {
    return NextResponse.redirect(new URL("/ops/login?e=wait", req.url), 303);
  }
  const form = await req.formData().catch(() => null);
  const ok = await keyMatches(String(form?.get("key") || ""));
  if (!ok) {
    tries.set(ip, t && now - t.first < WINDOW ? { first: t.first, n: t.n + 1 } : { first: now, n: 1 });
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.redirect(new URL("/ops/login?e=1", req.url), 303);
  }
  tries.delete(ip);
  const res = NextResponse.redirect(new URL("/ops", req.url), 303);
  res.cookies.set(COOKIE, await makeSession(), {
    httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: SESSION_HOURS * 3600,
  });
  return res;
}
