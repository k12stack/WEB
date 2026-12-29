# Operations dashboard (`/ops`)

An owner-only console at `https://www.k12stack.org/ops` that shows plan usage for the services
K12 Stack runs on, and the market-readiness gates.

**Viewing is public for now** (`OPS_PUBLIC = true` in `lib/ops/auth.js`, owner's choice, to show the console). Anyone with the link sees the numbers and the readiness gates. Entering readings still needs the owner's Google account, `k12stack@gmail.com`. Set `OPS_PUBLIC` to `false` to make the whole console owner-only again. The site footer links to it as "K12 Stack status".

While it is public, visitors see a copy of the owner's readings held in the site's data cache (`lib/ops/publicReadings.js`). If that copy is evicted, hand-entered cards read "Standing by" for visitors until the owner next opens the console.

## How sign-in works

`/ops` sends you to Google through the K12 Stack Supabase project. Supabase reports who signed in, and the site lets in only an account whose Google-verified email is the owner's. Anonymous demo visitors, other Google accounts, and email-code sign-ins are refused. A session lasts up to one hour, then you sign in again. When the sign-in service itself doesn't answer, the console stays shut and says so: "We're having trouble loading this right now. Your access hasn't changed." That is a third answer, apart from being refused and from a sign-in that wasn't finished.

**One-time setup in Supabase** (Authentication › URL Configuration › Redirect URLs): add `https://www.k12stack.org/ops/callback`. Without it Supabase sends you to the demo after Google instead of back to the console.

## Usage tokens (Vercel › web › Settings › Environment Variables, Production only)

| Variable | What it is | Needed for |
|---|---|---|
| `SUPABASE_ACCESS_TOKEN` | A Supabase access token (Account › Access Tokens). | Supabase and Resend panels |
| `GITHUB_TOKEN` | Fine-grained token, read-only: Actions and Metadata, on the k12stack repos. | GitHub panel |
| `VERCEL_TOKEN` | A Vercel token scoped to the k12stack team. | Vercel panel |

Mark each one Sensitive. Redeploy after adding them. A panel without its token says "Not connected".

Optional: `SUPABASE_PROJECT_REF`, `VERCEL_TEAM_ID`, `OPS_GITHUB_REPOS` (comma-separated) override the defaults.

## Readings you enter

**Update readings** in the top bar opens a drawer for numbers no provider hands over: Claude's session and weekly limits, Supabase egress, and any service whose token isn't set yet. A card with your readings shows "Updated 5 min ago" and behaves like the others. A live reading always replaces a hand-entered one for the same number. Readings are saved to the owner's Supabase account record (`user_metadata.ops_manual`), so they follow you across devices. The fields are listed in `lib/ops/manual.js`.

## What is and isn't live

- **Supabase**: database size, 30-day active users, storage, organizations, failed scheduled jobs. Read with one read-only query. Egress is not available this way; use the link.
- **Resend**: counted from K12 Stack's own `email_outbox`, not from Resend.
- **GitHub**: Actions minutes are an estimate from run times. The billing page is the official figure.
- **Vercel**: deployments in the last 24 hours.
- **Claude**: there is no documented way to read subscription limits from outside, so these are readings you enter.
- **Domain**: renewal date is entered by hand in `lib/ops/limits.js`.

Plan limits live in `lib/ops/limits.js`. Limits marked `verified: null` have not been confirmed against the provider; the console labels them "limit not confirmed".

Readiness gates live in `lib/ops/readiness.js`. Set `done: true` only when the gate's acceptance tests in the audit work order pass.

## Security notes

- Tokens are read only on the server. The browser receives numbers, never tokens.
- The Supabase access token can do anything your Supabase account can. Move these tokens to a separate private project when the pilot opens (work order T-27).
- Access depends on the security of the `k12stack@gmail.com` Google account. Turn on two-step verification for it.
- The console signs in through the demo Supabase project. When the pilot project exists (T-08), decide which project the console trusts.
- Sign-in sets httpOnly cookies on `/ops` only. The public pages set none.
- `OPS_DEMO=1` shows sample numbers on preview deployments only. It is ignored in production.

## Design

This page deliberately does not follow the design system (dark, animated, glowing) at the owner's request. The exception applies to `/ops` only. Its colors are in `app/ops/ops.css`.

## Not yet tested

The Google sign-in round trip has not been completed against the real Supabase project (it needs the owner's Google sign-in). The owner check was tested against a stand-in server.

The three provider calls in `lib/ops/sources.js` were written against the providers' documentation and have not run with real tokens. The Supabase query itself was run against production and works. First run: open `/ops`, and if a panel says "Error", the message names the provider and status code.

## Light and dark
The console is dark by default. The sun and moon button in the top bar switches it to light and back; the choice is kept in that browser (`localStorage` key `ops-mode`) and applied before the first paint by `app/ops/layout.js`. Both palettes live in `app/ops/ops.css` (`.ops-root` and `.ops-root[data-mode="light"]`); the canvas scene reads its colours from the same variables.
