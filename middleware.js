// Guards the owner-only operations console. Nothing else on the site passes through here.
import { NextResponse } from "next/server";
import { COOKIE, OPS_PUBLIC, ownerToken } from "@/lib/ops/auth";

export const config = { matcher: ["/ops/:path*", "/ops", "/api/ops/:path*"] };

const OPEN = new Set(["/ops/login", "/ops/callback", "/api/ops/login", "/api/ops/logout"]);
// Viewing is open while OPS_PUBLIC is on. Saving readings is never open.
const VIEW = new Set(["/ops", "/api/ops/data"]);

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  let res;
  if (OPEN.has(pathname) || (OPS_PUBLIC && VIEW.has(pathname) && req.method === "GET") || (await ownerToken(req.cookies.get(COOKIE)?.value))) {
    res = NextResponse.next();
  } else if (pathname.startsWith("/api/")) {
    res = NextResponse.json({ error: "Sign in first." }, { status: 401 });
  } else {
    res = NextResponse.redirect(new URL("/ops/login", req.url));
  }
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
