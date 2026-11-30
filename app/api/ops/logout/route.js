import { NextResponse } from "next/server";
import { COOKIE } from "@/lib/ops/auth";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const res = NextResponse.redirect(new URL("/ops/login", req.url), 303);
  res.cookies.set(COOKIE, "", { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 0 });
  return res;
}
