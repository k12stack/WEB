import { NextResponse } from "next/server";
import { COOKIE, PKCE_COOKIE, SUPABASE_KEY, SUPABASE_URL, ownerToken } from "@/lib/ops/auth";

export const dynamic = "force-dynamic";

// Google sends the person back here. Trade the one-time code for a session, then let in the owner only.
export async function GET(req) {
  const back = (e) => {
    const r = NextResponse.redirect(new URL("/ops/login?e=" + e, req.url), 303);
    r.cookies.set(PKCE_COOKIE, "", { path: "/ops", maxAge: 0 });
    return r;
  };
  const code = new URL(req.url).searchParams.get("code");
  const verifier = req.cookies.get(PKCE_COOKIE)?.value;
  if (!code || !verifier) return back("failed");
  let session;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=pkce`, {
      method: "POST", cache: "no-store",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ auth_code: code, code_verifier: verifier }),
    });
    if (!res.ok) return back("failed");
    session = await res.json();
  } catch {
    return back("failed");
  }
  if (!(await ownerToken(session?.access_token))) return back("denied");
  const res = NextResponse.redirect(new URL("/ops", req.url), 303);
  res.cookies.set(PKCE_COOKIE, "", { path: "/ops", maxAge: 0 });
  // Lax, not Strict: the browser arrives here from Google, and Strict cookies are withheld on that hop.
  res.cookies.set(COOKIE, session.access_token, {
    httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: Math.min(Number(session.expires_in) || 3600, 3600),
  });
  return res;
}
