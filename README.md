# K12 Stack

Free, open operations tools for K-12 school districts. Built with Next.js 14 (App Router) and deployable to Vercel in minutes.

## What's inside

- **Animated home page** — node-network hero, floating "stack" graphic, scroll reveals
- **Knowledge Stack** (`/tools`) — four live, browser-based tools:
  - Transportation Calculators — route cost, cost-per-rider, fleet replacement
  - Bond Project Dashboard — KPIs, charts, filterable project table (recharts)
  - School Safety Tools — emergency supply, reunification throughput, drill compliance
  - Resource Library — searchable, TASBO-style reference library
- **Stackverse** (`/stacks`) — experience stacks + Operations repos linking to your GitHub
- **About**, **Contact**, sponsor slots, fully mobile responsive
- Dark navy + silver theme, IBM Plex + Bricolage Grotesque type, large readable sizing

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy to Vercel

**Option A — Git (recommended)**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset auto-detects **Next.js**. Click Deploy. Done.

**Option B — CLI**
```bash
npm i -g vercel
vercel            # follow prompts
vercel --prod
```

Point your `k12stack.org` domain at the project in Vercel → Settings → Domains
(update your GoDaddy DNS to Vercel's nameservers or add the records Vercel shows).

## Edit the content (one place each)

| What | File |
|------|------|
| GitHub username, brand, email, socials, sponsors | `lib/site.js` |
| Stack names + repo slugs (the `/stacks` cards) | `lib/stacks.js` |
| Resource library entries | `lib/resources.js` |
| Bond dashboard demo data | `app/tools/bond-dashboard/page.js` (`PROJECTS`) |
| Theme colors | `tailwind.config.js` + `app/globals.css` |

### ⚠️ First thing to set
Open `lib/site.js` and change `GITHUB_USER` from `"YOUR_GITHUB_USERNAME"` to your
real GitHub handle. Every stack repo link is built from it automatically.

## Notes
- Static site — no database or server needed. Perfect for Vercel's free tier.
- Sponsor slots are static placeholders; add a logo to `public/` and set it in `lib/site.js`.
- The contact form opens the visitor's email app (no backend). Swap in Formspree
  or a Next API route later if you want hosted submissions.

## License
Copyright (C) 2026 Thomas D. Lawing. Licensed under the GNU Affero General Public License v3.0 (`LICENSE`).
