// robots.txt for k12stack.org. Every public page may be crawled; the sitemap lists the ones
// meant for search. The owner console (/ops) stays crawlable on purpose: it carries its own
// noindex, and Google can only honor that tag if it is allowed to read the page.
import { SITE_URL } from "@/lib/site";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
