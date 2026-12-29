import Image from "next/image";
import { SHOW_DEMO } from "@/lib/site";
import { SCREENS, SCREEN_FOR_STACK } from "@/lib/screens";

// A real K12 Stack screen in a quiet window frame. The captures are 1248px of screen padded to 1280, and the frame crops
// the padding. The list of screens, and the figures they show, is lib/screens.js.
export { SCREENS, SCREEN_FOR_STACK };

export default function AppWindow({ screen, className = "", priority = false, sizes = "(min-width: 1120px) 1000px, (min-width: 768px) 100vw, 170vw" }) {
  const s = SCREENS[screen];
  return (
    <div className={`overflow-hidden rounded-md border border-line bg-surface shadow-window ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-surface-subtle px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="ml-3 text-[11px] font-medium text-fg-muted">{SHOW_DEMO ? "demo.k12stack.org" : "K12 Stack"}</span>
      </div>
      {/* Phones see the left 760px (sidebar and main content) at a readable size;
          wider screens see the whole capture. */}
      <div className="relative aspect-[760/631] w-full overflow-hidden md:aspect-[1248/631]">
        <Image
          src={s.src}
          alt={s.alt}
          width={1280}
          height={631}
          priority={priority}
          sizes={sizes}
          className="absolute left-0 top-0 h-full w-[168.42%] max-w-none md:w-[102.564%]"
        />
      </div>
    </div>
  );
}
