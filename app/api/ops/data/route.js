import { NextResponse } from "next/server";
import { collect } from "@/lib/ops/sources";

export const dynamic = "force-dynamic";

// One collection a minute at most, however many tabs are open.
let cache = { at: 0, body: null };

export async function GET(req) {
  const fresh = new URL(req.url).searchParams.get("fresh") === "1";
  if (!fresh && cache.body && Date.now() - cache.at < 60_000) return NextResponse.json(cache.body);
  const body = await collect();
  cache = { at: Date.now(), body };
  return NextResponse.json(body);
}
