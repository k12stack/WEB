// =============================================================
//  K12 STACK — SITE CONFIG
//  Edit this file to update branding, navigation, and links.
// =============================================================

// 👇 CHANGE THIS to your GitHub username or org. Every "stack"
//    repo link on the site is built from it automatically.
export const GITHUB_USER = "k12stack";

// The live demo of K12 Stack (a synthetic district). The Stackverse cards open stacks here.
export const DEMO_URL = "https://demo.k12stack.org";

export const SITE = {
  name: "K12 Stack",
  tagline: "Invest in students, not systems.",
  domain: "k12stack.org",
  description:
    "District-owned operations software for K-12 school districts: one platform, and each district decides who runs each stack. Finance and purchasing, maintenance, facility rentals, capital projects, human resources and technology today, with governance and communications coming, plus free tools, templates and Texas references.",
  email: "hello@k12stack.org",
  githubOrgUrl: `https://github.com/${GITHUB_USER}?tab=repositories`,
  socials: {
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Stackverse", href: "/stacks" },
  { label: "Jobs", href: "/jobs" },
  { label: "Knowledge", href: "/tools" },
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
