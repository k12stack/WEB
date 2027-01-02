import "./globals.css";
import { Public_Sans } from "next/font/google";
import { SITE } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const publicSans = Public_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

// The picture shown when a link to the site is shared. The www address is the one the site answers on,
// so link-preview readers get the file without following a redirect.
const SHARE_IMAGE = {
  url: `https://www.${SITE.domain}/share-image.png`,
  width: 2400,
  height: 1254,
  alt: "Stop renting software you’ll never own. The K12 Stack bond program overview, shown with made-up demo data. k12stack.org",
};

export const metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: "K12 Stack — Custom Software Solutions for Every Aspect of K12 Education",
    template: "%s — K12 Stack",
  },
  description: SITE.description,
  // No title or description here: Next copies each page's own into its link preview, so the two always match.
  openGraph: {
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SHARE_IMAGE],
  },
};

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

// Light is the default. Applies a saved dark choice before first paint so the page never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={publicSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
