import { NextResponse } from "next/server";
import { collect } from "@/lib/ops/sources";
import { applyManual } from "@/lib/ops/manual";
import { COOKIE, checkOwner, readOwnerData } from "@/lib/ops/auth";
import { getPublicReadings, setPublicReadings } from "@/lib/ops/publicReadings";

export const dynamic = "force-dynamic";

// Provider readings are collected once a minute at most.
let cache = { at: 0, body: null };

export async function GET(req) {
  // The shared copy of the owner's readings is only stored by a request that makes no uncached call,
  // which in practice means a signed-out one. The console sends one after each owner read (Hud.js).
  const shared = await getPublicReadings();
  const token = req.cookies.get(COOKIE)?.value;
  const state = token ? await checkOwner(token) : "denied";
  const owner = state === "owner";
  const fresh = owner && new URL(req.url).searchParams.get("fresh") === "1"; // only the owner can force a re-read
  if (fresh || !cache.body || Date.now() - cache.at > 60_000) cache = { at: Date.now(), body: await collect() };
  let manual;
  if (owner) {
    const mine = await readOwnerData(token);
    if (mine.state === "owner") await setPublicReadings(mine.data);
    manual = mine.data || shared;
  } else {
    manual = shared;
  }
  const out = applyManual(cache.body, manual);
  if (!owner) delete out.fields; // visitors get numbers, not the entry form
  return NextResponse.json({ ...out, owner, ownerUnknown: state === "unavailable" });
}
