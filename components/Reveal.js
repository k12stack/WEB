// Content is visible on first paint. Reveal is kept as a plain wrapper so
// existing pages keep their structure; it no longer hides or animates content.
export default function Reveal({ children, className = "", as: Tag = "div" }) {
  return <Tag className={className}>{children}</Tag>;
}
