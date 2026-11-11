import React, { useMemo } from 'react';
import { usePerfTier } from './perf';

// Silk-like ribbons of thin lines, in the spirit of a wireframe wave. Each
// ribbon is a family of cubic curves interpolated between two edge curves,
// with a twist so the strands cross. The SVG is built once; the motion is
// CSS transforms on each ribbon's <svg>, which the GPU composites without
// repainting, so the animation costs no JavaScript per frame.

const lerp = (a, b, t) => a + (b - a) * t;

function ribbonPaths({ from, to, strands, twist, amp }) {
  const paths = [];
  for (let i = 0; i < strands; i++) {
    const t = i / (strands - 1);
    const wobble = Math.sin(t * Math.PI * twist) * amp;
    const pt = (k) => {
      const x = lerp(from[k][0], to[k][0], t);
      let y = lerp(from[k][1], to[k][1], t);
      // Middle control points swing in opposite directions: strands cross.
      if (k === 1) y += wobble;
      if (k === 2) y -= wobble;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    };
    paths.push(`M${pt(0)} C${pt(1)} ${pt(2)} ${pt(3)}`);
  }
  return paths;
}

// Ribbons in a 1600 x 900 canvas: a main sweep from the left up to the top
// right (like the reference), a crossing one and a faint lower one.
const RIBBONS = [
  {
    id: 'a',
    from: [[-200, 520], [350, 120], [900, 640], [1800, 60]],
    to: [[-200, 380], [450, 520], [1050, 80], [1800, 260]],
    strands: 46,
    twist: 1.3,
    amp: 170,
    width: 0.9,
    opacity: 0.55,
    anim: 'ribbon-a 22s ease-in-out infinite alternate',
  },
  {
    id: 'b',
    from: [[-200, 160], [500, 420], [1000, -60], [1800, 330]],
    to: [[-200, 300], [600, 40], [1150, 360], [1800, 120]],
    strands: 38,
    twist: 1.8,
    amp: 90,
    width: 0.8,
    opacity: 0.4,
    anim: 'ribbon-b 28s ease-in-out infinite alternate',
  },
  {
    id: 'c',
    from: [[-200, 880], [400, 600], [1100, 980], [1800, 640]],
    to: [[-200, 760], [550, 900], [1200, 620], [1800, 820]],
    strands: 30,
    twist: 1.1,
    amp: 70,
    width: 0.8,
    opacity: 0.22,
    anim: 'ribbon-c 34s ease-in-out infinite alternate',
  },
];

// One layer per ribbon: the CSS transform runs on a plain <div> wrapper,
// which the GPU composites (on SVG content it would repaint every frame).
function Ribbons({ moving }) {
  const ribbons = useMemo(() => RIBBONS.map((r) => ({ ...r, paths: ribbonPaths(r) })), []);
  return ribbons.map((r) => (
    <div
      key={r.id}
      className={`absolute inset-[-8%] ${moving(r.id) ? 'will-change-transform' : ''}`}
      style={{ opacity: r.opacity, animation: moving(r.id) ? r.anim : undefined }}
    >
    <svg className="h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        {/* Strands fade in from the left, violet in the middle, blue to the right */}
        <linearGradient id={`ribbon-${r.id}`} x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c4b5fd" stopOpacity="0" />
          <stop offset="0.25" stopColor="#c4b5fd" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#60a5fa" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <g stroke={`url(#ribbon-${r.id})`} strokeWidth={r.width}>
        {r.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
    </div>
  ));
}

// Fixed behind every section: dark base, soft violet/blue light fields and
// the line ribbons on top.
// - 'high' (desktop): every ribbon and light field drifts.
// - 'mid' (phones, tablets): only the main ribbon moves, so the GPU has a
//   single moving layer to composite while scrolling.
// - 'low' (reduced motion / data saver): everything stays still.
export default function Backdrop() {
  const tier = usePerfTier();
  const animated = tier === 'high';
  const drift = animated ? 'will-change-transform' : '';
  const moving = (id) => animated || (tier === 'mid' && id === 'a');
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className={`absolute -left-1/4 -top-1/4 h-[80vh] w-[90vw] bg-[radial-gradient(closest-side,rgba(124,58,237,0.42),transparent)] ${animated ? 'animate-[field-a_26s_ease-in-out_infinite_alternate]' : ''} ${drift}`} />
      <div className={`absolute -right-1/4 top-[10vh] h-[75vh] w-[80vw] bg-[radial-gradient(closest-side,rgba(37,99,235,0.34),transparent)] ${animated ? 'animate-[field-b_32s_ease-in-out_infinite_alternate]' : ''} ${drift}`} />
      <Ribbons moving={moving} />
      {tier !== 'low' && (
        <>
          {/* A soft light that travels along the main ribbon */}
          <div className="bg-glow-travel absolute left-0 top-0 h-[38vh] w-[46vw] bg-[radial-gradient(closest-side,rgba(196,181,253,0.32),rgba(139,92,246,0.12)_55%,transparent)] will-change-transform" />
          {/* Fine dust drifting upward (one tiled layer, moved by the GPU) */}
          <div className="bg-dust absolute inset-x-0 top-0 h-[calc(100%+960px)] will-change-transform" />
        </>
      )}
      <div className="noise-overlay absolute inset-0 opacity-[0.04]" />
      {/* Keeps text contrast steady over the brightest strands */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,6,13,0.05),rgba(7,6,13,0.45))]" />
    </div>
  );
}
