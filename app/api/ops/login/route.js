import { NextResponse } from "next/server";
import { PKCE_COOKIE, SUPABASE_URL, challengeFor, newVerifier } from "@/lib/ops/auth";

export const dynamic = "force-dynamic";

// Starts Google sign-in. The verifier stays in an httpOnly cookie; only its hash leaves.
export async function GET(req) {
  const verifier = newVerifier();
  const url = new URL(`${SUPABASE_URL}/auth/v1/authorize`);
  url.searchParams.set("provider", "google");
  url.searchParams.set("redirect_to", new URL("/ops/callback", req.url).toString());
  url.searchParams.set("code_challenge", await challengeFor(verifier));
  url.searchParams.set("code_challenge_method", "s256");
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(PKCE_COOKIE, verifier, { httpOnly: true, secure: true, sameSite: "lax", path: "/ops", maxAge: 600 });
  return res;
}
