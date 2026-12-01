// The site does not animate on load or on scroll (design-system README, Motion).
// These helpers keep their names so the homepage scenes render their still
// layout, the one they already had for visitors who ask for reduced motion.
// Motion that answers a person's action (a menu opening, a tab changing) is
// plain CSS and does not come through here.

// Always true: every scene draws its still layout.
export function useReducedMotion() {
  return true;
}

// Does nothing: no scene follows the scroll position.
export function useScrollProgress() {}

// Always true: content is in place on first paint.
export function useInView() {
  return true;
}
