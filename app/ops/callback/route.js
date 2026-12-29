import { NextResponse } from "next/server";
import { COOKIE, PKCE_COOKIE, SUPABASE_KEY, SUPABASE_URL, checkOwner, serverFailed } from "@/lib/ops/auth";

export const dynamic = "force-dynamic";

// Google sends the person back here. Trade the one-time code for a session, then let in the owner only.
// Three ways back to the sign-in page: "denied" (not the owner), "failed" (the sign-in wasn't finished) and
// "unavailable" (the sign-in service didn't answer, which says nothing about the person).
export async function GET(req) {
  const back = (e) => {
    const r = NextResponse.redirect(new URL("/ops/login?e=" + e, req.url), 303);
    r.cookies.set(PKCE_COOKIE, "", { path: "/ops", maxAge: 0 });
    return r;
  };
  const asked = new URL(req.url).searchParams, code = asked.get("code");
  if (["server_error", "temporarily_unavailable"].includes(asked.get("error"))) return back("unavailable");
  const verifier = req.cookies.get(PKCE_COOKIE)?.value;
  if (!code || !verifier) return back("failed");
  let session;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=pkce`, {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(8000),
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ auth_code: code, code_verifier: verifier }),
    });
    if (!res.ok) return back(serverFailed(res) ? "unavailable" : "failed");
    session = await res.json();
  } catch {
    return back("unavailable");
  }
  const state = await checkOwner(session?.access_token);
  if (state !== "owner") return back(state);
  const res = NextResponse.redirect(new URL("/ops", req.url), 303);
  res.cookies.set(PKCE_COOKIE, "", { path: "/ops", maxAge: 0 });
  // Lax, not Strict: the browser arrives here from Google, and Strict cookies are withheld on that hop.
  res.cookies.set(COOKIE, session.access_token, {
    httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: Math.min(Number(session.expires_in) || 3600, 3600),
  });
  return res;
}
