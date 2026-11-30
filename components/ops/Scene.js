"use client";

import { useEffect, useRef } from "react";

// The centre of the console: a slowly turning 3D model of the services K12 Stack runs on.
// Every service is a node around the K12 Stack core; light travels along the lines the way
// work does (GitHub ships to Vercel, Vercel reads Supabase, Supabase sends mail through Resend).
// Drawn on one canvas with hand-rolled perspective, so there is no 3D library to load.
const PEERS = [
  ["github", "vercel"], ["vercel", "supabase"], ["supabase", "resend"], ["domain", "vercel"], ["claude", "github"],
];

export default function Scene({ nodes, score, total }) {
  const ref = useRef(null);
  const data = useRef({ nodes, score, total });
  data.current = { nodes, score, total };

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    // Colours come from the console's palette, and are read again when it switches between dark and light.
    let tone = {};
    const readTone = () => {
      const css = getComputedStyle(canvas);
      const C = (n) => css.getPropertyValue(n).trim();
      tone = { ok: C("--hud-ok"), warn: C("--hud-warn"), bad: C("--hud-bad"), off: C("--hud-off"), cyan: C("--hud-cyan"), ink: C("--hud-ink"), dim: C("--hud-dim"),
        plate: C("--hud-plate"), mid: C("--hud-node-mid"), out: C("--hud-node-out"), coreA: C("--hud-core-a"), coreB: C("--hud-core-b"), packet: C("--hud-packet"),
        glow: parseFloat(C("--hud-glowk")) || 0, line: parseFloat(C("--hud-linea")) || 0.32 };
    };
    readTone();
    const root = canvas.closest(".ops-root");
    const mo = new MutationObserver(() => { readTone(); if (still) draw(performance.now()); });
    if (root) mo.observe(root, { attributes: true, attributeFilter: ["data-mode"] });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, raf = 0, t0 = performance.now();
    let mx = 0, my = 0, px = 0, py = 0;
    const packets = new Map(); // link key -> [{t, speed}]

    function size() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(performance.now());
    }

    function project(p, spin, tilt) {
      const cs = Math.cos(spin), sn = Math.sin(spin);
      let x = p[0] * cs - p[2] * sn, z = p[0] * sn + p[2] * cs, y = p[1];
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const y2 = y * ct - z * st; z = y * st + z * ct; y = y2;
      const D = 1100, k = D / (D + z), S = Math.min(w / 860, h / 640);
      return { x: w / 2 + x * k * S, y: h * 0.45 + y * k * S, k: k * S, z };
    }

    const bez = (a, c, b, t) => [0, 1, 2].map((i) => (1 - t) * (1 - t) * a[i] + 2 * (1 - t) * t * c[i] + t * t * b[i]);

    function link(a, b, lift, color, key, rate, spin, tilt, time) {
      const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - lift, (a[2] + b[2]) / 2];
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const q = project(bez(a, c, b, i / 24), spin, tilt);
        i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y);
      }
      ctx.strokeStyle = color; ctx.globalAlpha = tone.line; ctx.lineWidth = 1.4; ctx.stroke(); ctx.globalAlpha = 1;
      if (still || rate <= 0) return;
      let list = packets.get(key);
      if (!list) { list = []; packets.set(key, list); }
      if (list.length < 5 && Math.random() < rate) list.push({ t: 0, v: 0.004 + Math.random() * 0.005 });
      for (let i = list.length - 1; i >= 0; i--) {
        const pk = list[i]; pk.t += pk.v;
        if (pk.t >= 1) { list.splice(i, 1); continue; }
        for (let s = 0; s < 7; s++) { // head plus fading tail
          const q = project(bez(a, c, b, Math.max(0, pk.t - s * 0.018)), spin, tilt);
          ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.8, (3.4 - s * 0.4) * q.k), 0, 7);
          ctx.fillStyle = s ? color : tone.packet; ctx.globalAlpha = (1 - s / 7) * 0.9;
          ctx.shadowColor = color; ctx.shadowBlur = s ? 0 : 16 * tone.glow; ctx.fill();
        }
        ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      }
    }

    function draw(now) {
      const { nodes, score, total } = data.current;
      const time = (now - t0) / 1000;
      px += (mx - px) * 0.05; py += (my - py) * 0.05;
      const spin = (still ? 0.6 : time * 0.16) + px * 0.5;
      const tilt = -0.74 + py * 0.16;
      ctx.clearRect(0, 0, w, h);

      const N = nodes.length || 1, R = 300;
      const pos = new Map(nodes.map((n, i) => {
        const a = (i / N) * Math.PI * 2;
        return [n.id, [Math.cos(a) * R, (i % 2 ? -1 : 1) * 18 + Math.sin(time * 0.7 + i) * (still ? 0 : 7), Math.sin(a) * R]];
      }));
      const core = [0, 0, 0];

      // orbit ring on the floor of the scene
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * Math.PI * 2, q = project([Math.cos(a) * R, 0, Math.sin(a) * R], spin, tilt);
        i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y);
      }
      ctx.strokeStyle = tone.cyan; ctx.globalAlpha = 0.18; ctx.lineWidth = 1; ctx.setLineDash([3, 9]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;

      // lines and travelling light
      for (const n of nodes) {
        const col = tone[n.tone] || tone.cyan;
        link(pos.get(n.id), core, 60, col, n.id + ">core", n.tone === "off" ? 0 : 0.02 + (n.pct || 0) * 0.05, spin, tilt, time);
        link(core, pos.get(n.id), -40, tone.cyan, "core>" + n.id, n.tone === "off" ? 0 : 0.012, spin, tilt, time);
      }
      for (const [a, b] of PEERS) {
        if (!pos.has(a) || !pos.has(b)) continue;
        link(pos.get(a), pos.get(b), 110, tone.cyan, a + ">" + b, 0.02, spin, tilt, time);
      }

      // the core: a wire sphere turning inside two instrument rings
      const cp = project(core, spin, tilt), cr = 92 * cp.k;
      const glow = ctx.createRadialGradient(cp.x, cp.y, 0, cp.x, cp.y, cr * 2.4);
      glow.addColorStop(0, tone.coreA); glow.addColorStop(1, tone.coreB);
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cp.x, cp.y, cr * 2.4, 0, 7); ctx.fill();
      ctx.strokeStyle = tone.cyan; ctx.lineWidth = 1;
      const s2 = spin * 2.2;
      for (let j = 1; j < 8; j++) { // latitudes
        const la = (j / 8) * Math.PI - Math.PI / 2, rr = Math.cos(la) * 92, yy = Math.sin(la) * 92;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, q = project([Math.cos(a) * rr, yy, Math.sin(a) * rr], s2, tilt); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }
        ctx.globalAlpha = 0.34; ctx.stroke();
      }
      for (let j = 0; j < 8; j++) { // longitudes
        const lo = (j / 8) * Math.PI;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, q = project([Math.cos(a) * Math.cos(lo) * 92, Math.sin(a) * 92, Math.cos(a) * Math.sin(lo) * 92], s2, tilt); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }
        ctx.globalAlpha = 0.34; ctx.stroke();
      }
      ctx.globalAlpha = 1;
      for (const [rad, dir, gap, lw] of [[1.42, 1, 0.5, 3], [1.66, -1, 1.3, 1.5], [1.86, 1, 2.4, 1]]) {
        const a0 = (still ? 0.4 : time * 0.5 * dir) + rad;
        ctx.beginPath(); ctx.arc(cp.x, cp.y, cr * rad, a0, a0 + Math.PI * 2 - gap);
        ctx.lineWidth = lw; ctx.globalAlpha = 0.75; ctx.shadowColor = tone.cyan; ctx.shadowBlur = 12 * tone.glow; ctx.stroke(); ctx.shadowBlur = 0;
      }
      // readiness arc on the innermost ring
      if (total) {
        ctx.beginPath(); ctx.arc(cp.x, cp.y, cr * 1.42, -Math.PI / 2, -Math.PI / 2 + (score / total) * Math.PI * 2);
        ctx.strokeStyle = tone.ok; ctx.lineWidth = 5; ctx.globalAlpha = 1; ctx.stroke();
      }
      ctx.globalAlpha = 1; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const font = getComputedStyle(document.body).fontFamily;
      ctx.fillStyle = tone.ink; ctx.font = `700 ${Math.max(20, 30 * cp.k)}px ${font}`;
      ctx.fillText("K12 Stack", cp.x, cp.y - 10 * cp.k);
      ctx.fillStyle = tone.dim; ctx.font = `600 ${Math.max(14, 17 * cp.k)}px ${font}`;
      ctx.fillText(`${score} of ${total} gates ready`, cp.x, cp.y + 20 * cp.k);

      // service nodes, far ones first
      const drawn = nodes.map((n) => ({ n, q: project(pos.get(n.id), spin, tilt) })).sort((a, b) => b.q.z - a.q.z);
      for (const { n, q } of drawn) {
        const col = tone[n.tone] || tone.cyan, r = 30 * q.k, near = Math.max(0.55, Math.min(1, 1.15 - q.z / 700));
        ctx.globalAlpha = near;
        const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, r * 2.2);
        g.addColorStop(0, col); g.addColorStop(0.35, tone.mid); g.addColorStop(1, tone.out);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, r * 2.2, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, 7); ctx.fillStyle = tone.plate; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = col; ctx.globalAlpha = near * 0.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(q.x, q.y, r, -Math.PI / 2, -Math.PI / 2 + Math.max(0.02, n.pct ?? 1) * Math.PI * 2);
        ctx.lineWidth = 5 * q.k; ctx.globalAlpha = near; ctx.shadowColor = col; ctx.shadowBlur = 14 * tone.glow; ctx.stroke(); ctx.shadowBlur = 0;
        ctx.fillStyle = tone.ink; ctx.font = `700 ${Math.max(13, 16 * q.k)}px ${font}`;
        if (r > 15) ctx.fillText(n.short, q.x, q.y);
        const small = w < 560; // on a phone the panels below carry the numbers
        ctx.font = `700 ${small ? 13 : Math.max(16, 20 * q.k)}px ${font}`;
        ctx.fillText(n.name, q.x, q.y + r + (small ? 12 : 20 * q.k));
        if (!small) {
          ctx.fillStyle = col; ctx.font = `600 ${Math.max(14, 16 * q.k)}px ${font}`;
          ctx.fillText(n.headline, q.x, q.y + r + 42 * q.k);
        }
        ctx.globalAlpha = 1;
      }
      if (!still) raf = requestAnimationFrame(draw);
    }

    const move = (e) => { const r = canvas.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width - 0.5) * 2; my = ((e.clientY - r.top) / r.height - 0.5) * 2; };
    const ro = new ResizeObserver(size); ro.observe(canvas);
    window.addEventListener("pointermove", move);
    size();
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); window.removeEventListener("pointermove", move); };
  }, []);

  return <canvas ref={ref} role="img" aria-label="Animated model of the services K12 Stack runs on. The same numbers are in the panels beside it." />;
}
