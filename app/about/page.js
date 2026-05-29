import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "About — Technology Districts Own",
  description:
    "K12 Stack builds free, open operations software that school districts own, control, and shape. Our mission, the stack model, and why it matters.",
};

const PRINCIPLES = [
  { t: "Districts own it", d: "No license you rent forever. The code is open — fork it, host it, change it. Your data and your systems stay yours." },
  { t: "Built for operations", d: "Transportation, facilities, finance, safety, construction. The unglamorous work that keeps schools open every single day." },
  { t: "Integrated, not bolted on", d: "Each stack speaks to the others. One cohesive platform instead of a dozen disconnected vendors and manual workarounds." },
  { t: "Free where it counts", d: "Public dollars are scarce. The tools that help you stretch them shouldn't cost a fortune to access." },
];

export default function About() {
  return (
    <div className="wrap py-16 md:py-24">
      <Reveal>
        <div className="eyebrow mb-4">The mission</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl leading-[1.05]">
          School districts deserve technology they{" "}
          <span className="gradient-text">own, control, and shape.</span>
        </h1>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-10 grid md:grid-cols-2 gap-8 max-w-4xl">
          <p className="text-lg text-steel-200">
            Too many districts run on fragmented software that creates
            inefficiency, drives up cost, and quietly limits what their teams can
            do. Every new tool is another login, another contract, another silo.
          </p>
          <p className="text-lg text-steel-200">
            K12 Stack exists to change that — with integrated, open software that
            streamlines operations through automation, deep integration, and
            AI-assisted decisions. When districts control their technology, they
            spend less on systems and more on{" "}
            <span className="text-steel-100 font-medium">students.</span>
          </p>
        </div>
      </Reveal>

      {/* Principles */}
      <div className="mt-20 grid sm:grid-cols-2 gap-5">
        {PRINCIPLES.map((p, i) => (
          <Reveal key={p.t} delay={i * 70}>
            <div className="panel p-7 h-full">
              <div className="font-mono text-accent text-sm">0{i + 1}</div>
              <h3 className="mt-3 font-display text-2xl font-semibold">{p.t}</h3>
              <p className="mt-2 text-steel-300">{p.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* The stack model */}
      <Reveal>
        <div className="mt-24 panel silver-edge p-8 md:p-12">
          <div className="eyebrow mb-4">The stack model</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-2xl">
            What is a stack?
          </h2>
          <p className="mt-4 text-lg text-steel-300 max-w-3xl">
            A stack is a modular, open software solution that streamlines a real
            process through integration, automation, and AI-assisted
            decision-making — where each component works as part of a single,
            cohesive system. Need a work-order system? Deploy a stack. Need
            facility rentals, project management, an LMS? Deploy a stack. Then
            keep stacking.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["Knowledge Stack", "Free tools and references you can use today."],
              ["Operations Stack", "The systems that run district operations."],
              ["Teaching & Student", "Instruction and the learner experience."],
              ["Core Stack", "A district-owned layer that deploys it all."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-[var(--hairline)] p-4">
                <div className="font-display font-semibold text-steel-100">{t}</div>
                <div className="mt-1 text-sm text-steel-400">{d}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tools" className="btn btn-primary">Use the free tools</Link>
            <Link href="/stacks" className="btn btn-ghost">See the Stackverse</Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
