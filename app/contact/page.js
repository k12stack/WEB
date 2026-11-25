"use client";

import { useState } from "react";
import { SITE, DEMO_URL } from "@/lib/site";

const TOPICS = [
  "General",
  "Become a founding district",
  "Help shape a coming stack (HR, IT, governance, communications)",
  "Contributing code",
  "Sponsorship",
  "Feedback on a tool",
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General");
  const [message, setMessage] = useState("");

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `[K12 Stack] ${topic} — ${name || "Inquiry"}`
  )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;

  return (
    <div className="wrap py-16 md:py-24 grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
      <div>
        <div className="eyebrow mb-4">Contact</div>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">
          Let's build the operations layer schools deserve.
        </h1>
        <p className="mt-5 text-lg text-steel-300 max-w-md">
          Questions, contributions, district pilots, or sponsorship — reach out.
          K12 Stack is built in the open and better with collaborators.
        </p>

        <div className="mt-10 space-y-4">
          <a href={`${DEMO_URL}/#/start`} className="panel panel-hover p-5 flex items-center gap-4 block">
            <span className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 grid place-items-center text-accent">→</span>
            <span><div className="text-xs text-steel-400 font-mono uppercase tracking-wider">Free cloud pilot</div><div className="text-steel-100">Start your district now</div></span>
          </a>
          <a href={`mailto:${SITE.email}`} className="panel panel-hover p-5 flex items-center gap-4 block">
            <span className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 grid place-items-center text-accent">@</span>
            <span><div className="text-xs text-steel-400 font-mono uppercase tracking-wider">Email</div><div className="text-steel-100">{SITE.email}</div></span>
          </a>
          <a href={SITE.githubOrgUrl} target="_blank" rel="noreferrer" className="panel panel-hover p-5 flex items-center gap-4 block">
            <span className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 grid place-items-center text-accent">›_</span>
            <span><div className="text-xs text-steel-400 font-mono uppercase tracking-wider">GitHub</div><div className="text-steel-100">Fork the stacks</div></span>
          </a>
        </div>
      </div>

      <div className="panel silver-edge p-7 md:p-9">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm text-steel-300">Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="field mt-1.5" placeholder="Your name" />
          </label>
          <label className="block">
            <span className="text-sm text-steel-300">Email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="field mt-1.5" placeholder="you@district.org" />
          </label>
          <label className="block">
            <span className="text-sm text-steel-300">Topic</span>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className="field mt-1.5">
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-steel-300">Message</span>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className="field mt-1.5 resize-none" placeholder="How can we help?" />
          </label>
          <a href={mailto} className="btn btn-primary w-full justify-center">
            Send message
          </a>
          <p className="text-xs text-steel-400 text-center">Opens your email app with your message ready to send.</p>
        </div>
      </div>
    </div>
  );
}
