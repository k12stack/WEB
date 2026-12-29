// Guards the owner-only operations console. Nothing else on the site passes through here.
import { NextResponse } from "next/server";
import { COOKIE, OPS_PUBLIC, checkOwner } from "@/lib/ops/auth";
import { TROUBLE } from "@/lib/ops/words";

export const config = { matcher: ["/ops/:path*", "/ops", "/api/ops/:path*"] };

const OPEN = new Set(["/ops/login", "/ops/callback", "/api/ops/login", "/api/ops/logout"]);
// Viewing is open while OPS_PUBLIC is on. Saving readings is never open.
const VIEW = new Set(["/ops", "/api/ops/data"]);

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  const open = OPEN.has(pathname) || (OPS_PUBLIC && VIEW.has(pathname) && req.method === "GET");
  const state = open ? "owner" : await checkOwner(req.cookies.get(COOKIE)?.value);
  const down = state === "unavailable"; // the sign-in service didn't answer: still shut, but not a refusal
  let res;
  if (state === "owner") {
    res = NextResponse.next();
  } else if (pathname.startsWith("/api/")) {
    res = NextResponse.json({ error: down ? TROUBLE : "Sign in first." }, { status: down ? 503 : 401 });
  } else {
    res = NextResponse.redirect(new URL(down ? "/ops/login?e=unavailable" : "/ops/login", req.url));
  }
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
