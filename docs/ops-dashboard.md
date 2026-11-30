# Operations dashboard (`/ops`)

An owner-only console at `https://www.k12stack.org/ops` that shows plan usage for the services
K12 Stack runs on, and the market-readiness gates.

It is closed by default. Until `OPS_KEY` is set in Vercel, `/ops` answers 404.

## Turn it on (Vercel › web › Settings › Environment Variables, Production only)

| Variable | What it is | Needed for |
|---|---|---|
| `OPS_KEY` | A random secret of 24+ characters (`openssl rand -hex 24`). Keep it in a password manager. | Opening the console |
| `SUPABASE_ACCESS_TOKEN` | A Supabase access token (Account › Access Tokens). | Supabase and Resend panels |
| `GITHUB_TOKEN` | Fine-grained token, read-only: Actions and Metadata, on the k12stack repos. | GitHub panel |
| `VERCEL_TOKEN` | A Vercel token scoped to the k12stack team. | Vercel panel |

Mark each one Sensitive. Redeploy after adding them. A panel without its token says "Not connected".

Optional: `SUPABASE_PROJECT_REF`, `VERCEL_TEAM_ID`, `OPS_GITHUB_REPOS` (comma-separated) override the defaults.

## What is and isn't live

- **Supabase**: database size, 30-day active users, storage, organizations, failed scheduled jobs. Read with one read-only query. Egress is not available this way; use the link.
- **Resend**: counted from K12 Stack's own `email_outbox`, not from Resend.
- **GitHub**: Actions minutes are an estimate from run times. The billing page is the official figure.
- **Vercel**: deployments in the last 24 hours.
- **Claude**: there is no documented way to read subscription limits from outside. The panel links to the usage page.
- **Domain**: renewal date is entered by hand in `lib/ops/limits.js`.

Plan limits live in `lib/ops/limits.js`. Limits marked `verified: null` have not been confirmed against the provider; the console labels them "limit not confirmed".

Readiness gates live in `lib/ops/readiness.js`. Set `done: true` only when the gate's acceptance tests in the audit work order pass.

## Security notes

- Tokens are read only on the server. The browser receives numbers, never tokens.
- The Supabase access token can do anything your Supabase account can. Treat `OPS_KEY` like a password, and move these tokens to a separate private project when the pilot opens (work order T-27).
- Sign-in sets one httpOnly cookie for 12 hours. The public pages set none.
- Sign-in slowdown is per server instance. Put a Vercel firewall rate limit on `/api/ops/login` (T-27).
- `OPS_DEMO=1` shows sample numbers on preview deployments only. It is ignored in production.

## Design

This page deliberately does not follow the design system (dark, animated, glowing) at the owner's request. The exception applies to `/ops` only. Its colors are in `app/ops/ops.css`.

## Not yet tested

The three provider calls in `lib/ops/sources.js` were written against the providers' documentation and have not run with real tokens. The Supabase query itself was run against production and works. First run: open `/ops`, and if a panel says "Error", the message names the provider and status code.
