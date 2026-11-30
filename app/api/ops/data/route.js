import { NextResponse } from "next/server";
import { collect } from "@/lib/ops/sources";
import { applyManual } from "@/lib/ops/manual";
import { COOKIE, readOwnerData } from "@/lib/ops/auth";

export const dynamic = "force-dynamic";

// Provider readings are collected once a minute at most; the owner's own readings are read every time.
let cache = { at: 0, body: null };

export async function GET(req) {
  const fresh = new URL(req.url).searchParams.get("fresh") === "1";
  if (fresh || !cache.body || Date.now() - cache.at > 60_000) cache = { at: Date.now(), body: await collect() };
  const manual = await readOwnerData(req.cookies.get(COOKIE)?.value);
  return NextResponse.json(applyManual(cache.body, manual));
}
