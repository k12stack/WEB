// Owner-only gate for /ops. One Google account may open the console; nobody else can.
// Sign-in runs through the K12 Stack Supabase project's Google sign-in (PKCE). Supabase tells
// us who signed in; this file decides whether that person is the owner. Web Crypto only, so it
// works in middleware and in route handlers.
export const OWNER_EMAIL = "k12stack@gmail.com"; // the only account allowed. Change it here, nowhere else.
// true: anyone can view /ops (owner's choice, Nov 2026, to show the console). Entering readings
// still needs the owner's Google sign-in. Set to false to make the whole console owner-only again.
export const OPS_PUBLIC = true;
export const COOKIE = "ops_session";
export const PKCE_COOKIE = "ops_pkce";

export const SUPABASE_URL = (process.env.SUPABASE_URL || "https://agdgpcvfdscmdfodtlsn.supabase.co").replace(/\/$/, "");
// Publishable key: public by design, the same one the app serves to every browser.
export const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_Qlboofh_25Bur1osbvQFJw_eO7dBlts";

const enc = new TextEncoder();
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export function newVerifier() {
  return b64url(crypto.getRandomValues(new Uint8Array(48)));
}
export async function challengeFor(verifier) {
  return b64url(await crypto.subtle.digest("SHA-256", enc.encode(verifier)));
}

// The owner test. Every line must hold:
//  - the account's email is exactly the owner's
//  - Supabase marks the email confirmed and the account is not an anonymous demo visitor
//  - Supabase (not the browser) lists Google as a sign-in provider for the account
//  - the Google identity itself carries the owner's email, verified by Google
export function isOwner(user) {
  if (!user || typeof user !== "object") return false;
  const same = (v) => typeof v === "string" && v.trim().toLowerCase() === OWNER_EMAIL;
  if (!same(user.email)) return false;
  if (!user.email_confirmed_at || user.is_anonymous === true) return false;
  const providers = user.app_metadata?.providers || [user.app_metadata?.provider];
  if (!providers.includes("google")) return false;
  const g = (user.identities || []).find((i) => i.provider === "google");
  return Boolean(g && same(g.identity_data?.email) && g.identity_data?.email_verified === true);
}

// Supabase is down, too busy or can't be reached: that says nothing about who is asking.
export const serverFailed = (res) => res.status >= 500 || res.status === 429 || res.status === 408;

// Ask Supabase who a token belongs to: "owner", "denied", or "unavailable" when it didn't give an answer.
// Only "owner" opens anything. Real answers are remembered for a minute per server instance; "unavailable" never is.
const seen = new Map();
export async function checkOwner(token) {
  if (!token || typeof token !== "string" || token.length > 4096) return "denied";
  const hit = seen.get(token);
  if (hit && hit.until > Date.now()) return hit.state;
  let state;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (serverFailed(res)) return "unavailable";
    state = res.ok && isOwner(await res.json()) ? "owner" : "denied";
  } catch {
    return "unavailable";
  }
  if (seen.size > 200) seen.clear();
  seen.set(token, { state, until: Date.now() + 60_000 });
  return state;
}

// The owner's hand-entered readings live in their own Supabase account record (user_metadata),
// so they follow the owner across devices without a new table or secret.
// Gives { state, data }: the same three states as checkOwner, and the readings when the state is "owner".
export async function readOwnerData(token) {
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (serverFailed(res)) return { state: "unavailable", data: null };
    const user = res.ok ? await res.json() : null;
    return isOwner(user) ? { state: "owner", data: user.user_metadata?.ops_manual || {} } : { state: "denied", data: null };
  } catch { return { state: "unavailable", data: null }; }
}

export async function saveOwnerData(token, opsManual) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: "PUT", cache: "no-store", signal: AbortSignal.timeout(15000),
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ data: { ops_manual: opsManual } }),
  });
  return res.ok;
}
