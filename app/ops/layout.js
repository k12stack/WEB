import "./ops.css";

export const metadata = { title: { default: "Status and usage", template: "%s — K12 Stack" }, robots: { index: false, follow: false } };

// The operations dashboard deliberately does not follow the public design system: it is an animated console
// (owner's request, Nov 2026) that covers the site chrome. Dark by default; the sun and moon button switches to
// light, and this script applies a saved choice before the first paint.
const modeScript = `(function(){try{var m=localStorage.getItem("ops-mode");if(m==="light"||m==="dark")document.getElementById("ops-root").dataset.mode=m}catch(e){}})();`;

export default function OpsLayout({ children }) {
  return (
    <div className="ops-root" id="ops-root" data-mode="dark" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: modeScript }} />
      {children}
    </div>
  );
}
