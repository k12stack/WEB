// Owner-only gate for /ops. Works in middleware and in route handlers (Web Crypto only).
// The page does not exist unless OPS_KEY is set in Vercel to a long random value.
export const COOKIE = "ops_session";
export const SESSION_HOURS = 12;
const enc = new TextEncoder();

export function opsKey() {
  const k = process.env.OPS_KEY || "";
  return k.length >= 24 ? k : null;
}

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}

// Compare without leaking where two strings differ.
export function sameString(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function keyMatches(given) {
  const key = opsKey();
  if (!key || typeof given !== "string") return false;
  // hash both so length is equal before comparing
  const [a, b] = await Promise.all([hmac(key, "cmp:" + given), hmac(key, "cmp:" + key)]);
  return sameString(a, b);
}

export async function makeSession() {
  const key = opsKey();
  const exp = Date.now() + SESSION_HOURS * 3600_000;
  return `${exp}.${await hmac(key, "ops:" + exp)}`;
}

export async function validSession(value) {
  const key = opsKey();
  if (!key || !value) return false;
  const [exp, sig] = String(value).split(".");
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return sameString(sig, await hmac(key, "ops:" + exp));
}
