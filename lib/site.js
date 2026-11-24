// =============================================================
//  K12 STACK — SITE CONFIG
//  Edit this file to update branding, navigation, and links.
// =============================================================

// 👇 CHANGE THIS to your GitHub username or org. Every "stack"
//    repo link on the site is built from it automatically.
export const GITHUB_USER = "k12stack";

// The live demo of K12 Stack (a synthetic district). The Stackverse cards open stacks here.
export const DEMO_URL = "https://k12-stack.vercel.app";

export const SITE = {
  name: "K12 Stack",
  tagline: "Invest in students, not systems.",
  domain: "k12stack.org",
  description:
    "Free, open operations tools for K-12 school districts. Transportation calculators, bond dashboards, safety tools, and a Texas-focused resource library — built by operators, for operators.",
  email: "hello@k12stack.org",
  githubOrgUrl: `https://github.com/${GITHUB_USER}`,
  socials: {
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Knowledge Stack", href: "/tools" },
  { label: "Stackverse", href: "/stacks" },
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
