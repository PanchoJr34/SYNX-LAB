import { useMemo, useState, useEffect } from 'react';
import { usePerfTier } from './perf';

// Silk-like wireframe ribbons interpolated from cubic bezier edge curves.
const lerp = (a, b, t) => a + (b - a) * t;

function ribbonPaths({ from, to, strands, twist, amp }) {
  const paths = [];
  for (let i = 0; i < strands; i++) {
    const t = i / (strands - 1);
    const wobble = Math.sin(t * Math.PI * twist) * amp;
    const pt = (k) => {
      const x = lerp(from[k][0], to[k][0], t);
      let y = lerp(from[k][1], to[k][1], t);
      // Middle control points swing in opposite directions so strands cross.
      if (k === 1) y += wobble;
      if (k === 2) y -= wobble;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    };
    paths.push(`M${pt(0)} C${pt(1)} ${pt(2)} ${pt(3)}`);
  }
  return paths;
}

// Ribbon configurations: main sweep (a), counter-crossing (b), and lower subtle band (c).
const RIBBONS = [
  {
    id: 'a',
    from: [[-200, 520], [350, 120], [900, 640], [1800, 60]],
    to: [[-200, 380], [450, 520], [1050, 80], [1800, 260]],
    strands: 46,
    twist: 1.3,
    amp: 170,
    width: 0.9,
    opacity: 0.35,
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
    opacity: 0.25,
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
    opacity: 0.15,
    anim: 'ribbon-c 34s ease-in-out infinite alternate',
  },
];

// GPU-composited ribbon layer: CSS transforms run on wrapper divs.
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
          {/* Strand gradient: transparent to silver to purple glow to champagne gold */}
          <linearGradient id={`ribbon-${r.id}`} x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#e2e8f0" stopOpacity="0" />
            <stop offset="0.25" stopColor="#e2e8f0" stopOpacity="0.85" />
            <stop offset="0.58" stopColor="#a855f7" stopOpacity="0.9" />
            <stop offset="1" stopColor="#e6d5b8" stopOpacity="0.8" />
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

// Ambient backdrop: obsidian base, radial glow fields, silk ribbons, and dust.
export default function Backdrop() {
  const tier = usePerfTier();
  const [paused, setPaused] = useState(() => (typeof document !== 'undefined' ? document.hidden : false));

  useEffect(() => {
    const handleVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const animated = tier === 'high';
  const drift = animated ? 'will-change-transform' : '';
  const moving = (id) => animated || (tier === 'mid' && id === 'a');

  return (
    <div
      aria-hidden="true"
      data-backdrop-paused={paused ? '' : undefined}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian"
    >
      {/* Field A: deep purple glow */}
      <div
        className={`absolute -left-1/4 -top-1/4 h-[80vh] w-[90vw] bg-[radial-gradient(closest-side,rgba(124,58,237,0.32),transparent)] ${drift}`}
        style={{ animation: animated ? 'field-a 26s ease-in-out infinite alternate' : undefined }}
      />
      {/* Field B: subtle warm champagne glow */}
      <div
        className={`absolute -right-1/4 top-[10vh] h-[75vh] w-[80vw] bg-[radial-gradient(closest-side,rgba(230,213,184,0.12),transparent)] ${drift}`}
        style={{ animation: animated ? 'field-b 32s ease-in-out infinite alternate' : undefined }}
      />
      <Ribbons moving={moving} />
      {tier === 'high' && (
        <>
          {/* Light travelling along the main ribbon */}
          <div className="bg-glow-travel absolute left-0 top-0 h-[38vh] w-[46vw] bg-[radial-gradient(closest-side,rgba(168,85,247,0.26),rgba(230,213,184,0.10)_55%,transparent)] will-change-transform" />
          {/* Fine dust drifting upward */}
          <div className="bg-dust absolute inset-x-0 top-0 h-[calc(100%+960px)] will-change-transform" />
        </>
      )}
      <div className="noise-overlay absolute inset-0 opacity-[0.04]" />
      {/* Contrast veil ensuring AA text legibility across all sections */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,6,14,0.15),rgba(7,6,14,0.55))]" />
    </div>
  );
}

