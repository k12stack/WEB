import { NextResponse } from "next/server";
import { COOKIE, readOwnerData, saveOwnerData } from "@/lib/ops/auth";
import { TROUBLE } from "@/lib/ops/words";
import { cleanValues, mergeManual } from "@/lib/ops/manual";
import { setPublicReadings } from "@/lib/ops/publicReadings";

export const dynamic = "force-dynamic";

// Saves the owner's readings: { readings: { claude: { session_pct: 40 }, ... } }. An empty value clears a reading.
export async function POST(req) {
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return NextResponse.json({ error: "Wrong origin." }, { status: 403 });
  const token = req.cookies.get(COOKIE)?.value;
  const body = await req.json().catch(() => null);
  if (!body || typeof body.readings !== "object" || !body.readings) return NextResponse.json({ error: "Nothing to save." }, { status: 400 });
  let { state, data } = await readOwnerData(token);
  if (state === "unavailable") return NextResponse.json({ error: TROUBLE }, { status: 503 });
  if (state !== "owner") return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  let changed = 0;
  for (const [source, values] of Object.entries(body.readings)) {
    const clean = cleanValues(source, values);
    if (!Object.keys(clean).length) continue;
    data = mergeManual(data, source, clean); changed++;
  }
  if (!changed) return NextResponse.json({ error: "Those weren't numbers the console can use." }, { status: 400 });
  if (!(await saveOwnerData(token, data))) return NextResponse.json({ error: "Couldn't save. Try again." }, { status: 502 });
  await setPublicReadings(data);
  return NextResponse.json({ ok: true });
}
