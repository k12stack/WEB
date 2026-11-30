import "./ops.css";

export const metadata = { title: "Operations", robots: { index: false, follow: false } };

// The operations dashboard is owner-only and deliberately does not follow the public design
// system: it is a dark, animated console (owner's request, Nov 2026). It covers the site chrome.
export default function OpsLayout({ children }) {
  return <div className="ops-root">{children}</div>;
}
