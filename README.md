# K12 Stack website

The public site at k12stack.org: what K12 Stack is, the Stackverse, the job board, free tools and Texas references, and the legal pages. The product itself (the live demo and cloud pilot) is a separate repository, `k12stack/k12-stack`, served at demo.k12stack.org.

Follow K12 Stack on [LinkedIn](https://www.linkedin.com/company/k12stack), [Facebook](https://www.facebook.com/k12stack) and [Instagram](https://www.instagram.com/k12stack/).

K12 Stack is free and open source under the AGPL-3.0 license. Bug reports, ideas and contributions for the site go to [`k12stack/k12-stack`](https://github.com/k12stack/k12-stack/issues/new/choose) with the `area: website` label, so there is one front door; see its `CONTRIBUTING.md` and `SECURITY.md`.

Built with Next.js 14 (App Router) and Tailwind CSS, deployed on Vercel. Light and dark themes; Public Sans.

## Pages

| Route | What it is |
|---|---|
| `/` | Home: the stacks, screenshots from the demo, what comes next |
| `/stacks` | Stackverse: each stack, live or coming soon, linking into the demo |
| `/jobs`, `/jobs/[district]`, `/jobs/districts` | Public job board, read from the K12 Stack database (`lib/jobs.js`) |
| `/tools` | Knowledge: software cost calculator, procurement and public information references, resource library |
| `/community` | How to report what's broken, suggest a feature or share a district story (GitHub Issues and Discussions) |
| `/about`, `/contact` | About K12 Stack; contact (opens the visitor's email app) |
| `/terms`, `/privacy` | Terms of Use and Privacy Policy |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Settings

| Variable | Used by |
|---|---|
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | The job board (`lib/jobs.js`). The publishable key is public by design; never put a secret key here. |
| `APP_URL` | Where real applicants apply (`lib/jobs.js`). Default `https://app.k12stack.org`. Sample jobs always open on the demo. |

## The demo switch
`SHOW_DEMO` in `lib/site.js` is off for now: the site points to the repository and the social pages, with no demo links on the stacks, no pilot prompts and no job board link. Set it to `true` to bring them back. The home page's "Try the demo" button has its own switch, `DEMO_BUTTON`, and is on.

## Edit the content

| What | File |
|------|------|
| Brand, email, navigation | `lib/site.js` |
| Stacks and their status | `lib/stacks.js` |
| Resource library | `lib/resources.js` |
| Theme | `tailwind.config.js`, `app/globals.css` |

Pushes to `main` deploy to production on Vercel; pull requests get a preview link.

## License
Copyright (C) 2026 Thomas D. Lawing. Licensed under the GNU Affero General Public License v3.0 (`LICENSE`).
