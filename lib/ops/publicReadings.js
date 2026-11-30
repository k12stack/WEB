// The owner's readings, kept where visitors' requests can read them while the console is public.
// The source of truth stays in the owner's Supabase account record; this is a copy in Next's
// shared data cache, refreshed every time the owner loads or saves. If the copy is ever evicted,
// visitors see "Standing by" on hand-entered cards until the owner next opens the console.
import { unstable_cache, revalidateTag } from "next/cache";

const TAG = "ops-public-readings";
let latest = null; // also serves this server instance directly

const cached = unstable_cache(async () => {
  if (latest === null) throw new Error("no readings on this instance");
  return latest;
}, [TAG], { tags: [TAG] });

export async function getPublicReadings() {
  try {
    const v = await cached(); // on an instance that holds the readings, a miss here writes the shared copy
    if (latest !== null && JSON.stringify(v) !== JSON.stringify(latest)) return latest;
    return v;
  } catch { return latest; }
}

// Called on every owner load and save. The shared copy is rewritten at the start of the next
// request to the data route (see the note there), not in this one.
export async function setPublicReadings(value) {
  const next = JSON.stringify(value || {});
  if (latest !== null && JSON.stringify(latest) === next) return;
  latest = JSON.parse(next);
  try { revalidateTag(TAG); } catch { /* the in-memory copy still serves this instance */ }
}
