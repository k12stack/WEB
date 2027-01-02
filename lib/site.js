import M from "./manifest.snapshot.json";

// =============================================================
//  K12 STACK — SITE CONFIG
//  Edit this file to update branding, navigation, and links.
// =============================================================

// 👇 CHANGE THIS to your GitHub username or org. Every "stack"
//    repo link on the site is built from it automatically.
export const GITHUB_USER = "k12stack";

const LIVE = M.stacks.filter((s) => s.status === "live");
const listOf = (xs) => `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

// The live demo of K12 Stack (a synthetic district). The Stackverse cards open stacks here.
export const DEMO_URL = "https://demo.k12stack.org";

// Off for now (owner, 2026-12-22): the site promotes the repository and the social pages, and shows no
// demo links on each stack, pilot prompts or anything that asks for a sign-in. The demo runs at DEMO_URL.
// Set to true to bring them all back. The job board is in the menu and footer either way (owner, 2026-12-22 night).
export const SHOW_DEMO = false;

// The home page's "Try the demo" button (owner, 2026-12-22 evening). It opens the demo's first page, where a
// visitor chooses a person, not a stack. It works on its own, whatever SHOW_DEMO says.
export const DEMO_BUTTON = true;
// "#/" always opens the page that asks whose day to see. Without it, someone who has tried the demo before lands on
// the to-dos of the person they last chose.
export const DEMO_FIRST_PAGE = `${DEMO_URL}/#/`;

// The address visitors land on (k12stack.org redirects here). robots.txt and the sitemap use it,
// so search engines are handed the final address and not a redirect.
export const SITE_URL = "https://www.k12stack.org";

export const SITE = {
  name: "K12 Stack",
  tagline: "Invest in students, not systems.",
  domain: "k12stack.org",
  // Built from the demo's stack list, so it can't fall behind (lib/manifest.snapshot.json).
  description: `Custom software solutions for every aspect of K12 education. Free, open source, districts own it: one platform, and each district decides who runs each stack. ${listOf(LIVE.map((s) => s.name.replace(/ Stack$/, "")))} are ready to try in the demo on a shared Core, with more coming, plus free tools, templates and Texas references. K12 Stack is a seed — built to keep growing. Download it and customize it for your own use.`,
  email: "hello@k12stack.org",
  githubOrgUrl: `https://github.com/${GITHUB_USER}?tab=repositories`,
  // The code and how to take part in it.
  githubRepoUrl: `https://github.com/${GITHUB_USER}/k12-stack`,
  issuesUrl: `https://github.com/${GITHUB_USER}/k12-stack/issues/new/choose`,
  wikiUrl: `https://github.com/${GITHUB_USER}/k12-stack/wiki`,
  discussionsUrl: `https://github.com/${GITHUB_USER}/k12-stack/discussions`,
  securityUrl: `https://github.com/${GITHUB_USER}/k12-stack/security/policy`,
  license: "AGPL-3.0",
  // OWNER: put a P.O. box or registered-agent address here before this ships, or leave it empty.
  // When empty, the Terms and Privacy pages ask for notices by email and show no street address.
  mailingAddress: "",
  // Social accounts, filled in once each is open. Empty ones are not shown.
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/k12stack" },
    { label: "Facebook", url: "https://www.facebook.com/k12stack" },
    { label: "Instagram", url: "https://www.instagram.com/k12stack/" },
    { label: "YouTube", url: "" },
    { label: "TikTok", url: "" },
  ],
};

// Ready-made share links. Each opens that site's own share window; nothing is posted until the person posts it.
const share = encodeURIComponent(SITE_URL);
export const SHARE = [
  { label: "Share on LinkedIn", url: `https://www.linkedin.com/sharing/share-offsite/?url=${share}` },
  { label: "Share on Facebook", url: `https://www.facebook.com/sharer/sharer.php?u=${share}` },
  { label: "Share by email", url: `mailto:?subject=${encodeURIComponent("Custom software solutions for every aspect of K12 education")}&body=${encodeURIComponent(`K12 Stack is free, open-source custom software solutions for every aspect of K12 education that school districts own: ${SITE_URL}`)}` },
];

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Stackverse", href: "/stacks" },
  { label: "Jobs", href: "/jobs" },
  { label: "Knowledge", href: "/tools" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Sponsor slots are static placeholders. Drop in a logo (public/)
// and a link, or leave as an open invitation.
export const SPONSORS = [
  { name: "Your district partner here", url: "/contact", logo: null },
  { name: "Sponsor a Stack", url: "/contact", logo: null },
  { name: "Vendor spotlight", url: "/contact", logo: null },
  { name: "Become a sponsor", url: "/contact", logo: null },
];
