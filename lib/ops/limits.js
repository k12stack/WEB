// Plan limits shown on the operations dashboard. These are not read from the providers:
// update them here when a plan changes. `verified` is the day someone last checked the source.
export const LIMITS = {
  supabase: {
    plan: "Free",
    source: "https://supabase.com/pricing",
    verified: "2026-11-29",
    dbBytes: 500 * 1024 * 1024,
    storageBytes: 1024 * 1024 * 1024,
    monthlyActiveUsers: 50000,
    egressBytes: 5 * 1024 * 1024 * 1024, // not measurable from here; see the usage page
    activeProjects: 2,
    notes: ["Free projects pause after 1 week without activity.", "No automatic backups on Free."],
  },
  github: {
    plan: "Free",
    source: "https://docs.github.com/en/billing/concepts/product-billing/github-actions",
    verified: null, // UNVERIFIED: confirm the included minutes for the plan on the billing page
    actionsMinutes: 2000,
  },
  vercel: {
    plan: "Hobby",
    source: "https://vercel.com/docs/limits",
    verified: null, // UNVERIFIED: confirm on the Vercel usage page
    deploymentsPerDay: 100,
    notes: ["Hobby is for non-commercial, personal use only."],
  },
  resend: {
    plan: "Free",
    source: "https://resend.com/pricing",
    verified: null, // UNVERIFIED
    emailsPerMonth: 3000,
    emailsPerDay: 100,
  },
  domain: {
    name: "k12stack.org",
    registrar: "GoDaddy",
    expires: "2027-04-07",
    autoRenew: true,
    transferLock: true,
    checked: "2026-11-29",
  },
};

export const LINKS = {
  claude: "https://claude.ai/settings/usage",
  supabase: "https://supabase.com/dashboard/org/_/usage",
  github: "https://github.com/organizations/k12stack/settings/billing",
  vercel: "https://vercel.com/k12stack-8997s-projects/~/usage",
  resend: "https://resend.com/emails",
  domain: "https://dcc.godaddy.com/control/portfolio",
};
