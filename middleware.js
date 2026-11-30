// Guards the owner-only operations dashboard. Nothing else on the site passes through here.
import { NextResponse } from "next/server";
import { COOKIE, opsKey, validSession } from "@/lib/ops/auth";

export const config = { matcher: ["/ops/:path*", "/ops", "/api/ops/:path*"] };

const notFound = () => new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });

export async function middleware(req) {
  // Closed by default: without OPS_KEY the dashboard does not exist.
  if (!opsKey()) return notFound();
  const { pathname } = req.nextUrl;
  const open = pathname === "/ops/login" || pathname === "/api/ops/login";
  const ok = await validSession(req.cookies.get(COOKIE)?.value);
  if (!ok && !open) {
    if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
    return NextResponse.redirect(new URL("/ops/login", req.url));
  }
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
