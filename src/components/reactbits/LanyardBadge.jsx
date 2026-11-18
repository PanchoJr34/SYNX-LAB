import { useState, useRef, useEffect, useCallback } from 'react';

/**
 * LanyardBadge - Swinging 3D badge on a stretchy woven band
 * Features:
 * - Real-time physics simulation (pendulum swing, spring tension, drag, fling momentum)
 * - Dynamic SVG woven strap following physics anchor
 * - Click to flip (Front / Back 3D flip)
 * - Holographic foil sheen moving with card angle
 * - Metallic carabiner & swivel hardware
 */
export default function LanyardBadge({
  name = 'Ingeniero',
  role = 'Core Engineering',
  id = 'SNX-001',
  specialty = '',
  bandColor = '#5227ff',
  accentColor = '#a855f7',
  photo = null,
  avatarUrl = null,
  initials = 'SX',
  className = '',
}) {
  const containerRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imgError, setImgError] = useState(false);
  const resolvedPhoto = avatarUrl || photo;

  // Physics state
  const stateRef = useRef({
    // Anchor at top center of container
    anchorX: 160,
    anchorY: 10,
    // Current card position (top-center of card)
    x: 160,
    y: 180,
    // Velocity
    vx: 0,
    vy: 0,
    // Rotation angles (degrees)
    rotX: 0,
    rotY: 0,
    rotZ: 0,
    rotZVel: 0,
    // Drag tracking
    dragStartX: 0,
    dragStartY: 0,
    dragCardStartX: 0,
    dragCardStartY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastPointerTime: 0,
    isDragging: false,
    hovered: false,
  });

  const cardRef = useRef(null);
  const strapPathRef = useRef(null);
  const sheenRef = useRef(null);
  const animFrameRef = useRef(null);
  const isVisibleRef = useRef(true);
  const isRunningRef = useRef(false);

  // Spring physics constants
  const REST_LENGTH = 160; // resting distance between anchor and card
  const STIFFNESS = 0.045; // spring tension
  const DAMPING = 0.94; // air resistance damping
  const GRAVITY = 0.45; // downwards gravitational pull

  const renderFrame = useCallback(() => {
    const s = stateRef.current;

    if (!s.isDragging) {
      // Vector from anchor to card
      const dx = s.x - s.anchorX;
      const dy = s.y - s.anchorY;
      const currentDist = Math.sqrt(dx * dx + dy * dy) || 1;

      // Spring displacement from rest length
      const stretch = currentDist - REST_LENGTH;
      const springForce = stretch * STIFFNESS;

      // Unit vector
      const nx = dx / currentDist;
      const ny = dy / currentDist;

      // Forces
      const fx = -springForce * nx - (dx / REST_LENGTH) * 0.4;
      const fy = -springForce * ny + GRAVITY;

      // Apply forces to velocity
      s.vx = (s.vx + fx) * DAMPING;
      s.vy = (s.vy + fy) * DAMPING;

      // Apply velocity to position
      s.x += s.vx;
      s.y += s.vy;

      // Calculate tilt from swinging movement
      const targetRotZ = Math.atan2(dx, dy) * (180 / Math.PI) * 0.75;
      s.rotZ += (targetRotZ - s.rotZ) * 0.12;

      const targetRotX = Math.min(25, Math.max(-25, -s.vy * 1.5));
      s.rotX += (targetRotX - s.rotX) * 0.1;

      // Gentle natural breathing sway when almost at rest
      if (Math.abs(s.vx) < 0.1 && Math.abs(s.vy) < 0.1 && s.hovered) {
        const time = Date.now() * 0.002;
        s.x += Math.sin(time) * 0.15;
      }
    } else {
      // During drag: calculate tilt from displacement
      const dx = s.x - s.anchorX;
      const targetRotZ = Math.atan2(dx, s.y - s.anchorY) * (180 / Math.PI) * 0.65;
      s.rotZ += (targetRotZ - s.rotZ) * 0.2;
    }

    // Update DOM transforms directly for smooth 60fps execution
    if (cardRef.current) {
      const offsetX = s.x - s.anchorX;
      const offsetY = s.y - s.anchorY - REST_LENGTH;
      const baseFlip = isFlipped ? 180 : 0;

      cardRef.current.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0) rotateX(${s.rotX.toFixed(2)}deg) rotateY(${(baseFlip + s.rotY).toFixed(2)}deg) rotateZ(${s.rotZ.toFixed(2)}deg)`;
    }

    // Update curved strap SVG path
    if (strapPathRef.current) {
      const ax = s.anchorX;
      const ay = s.anchorY;
      const cx = s.x;
      const cy = s.y;

      // Calculate midpoint and dynamic curve bend
      const midX = (ax + cx) / 2 + (s.vx || 0) * 2;
      const midY = (ay + cy) / 2;

      strapPathRef.current.setAttribute(
        'd',
        `M ${ax} ${ay} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)}`
      );
    }

    // Dynamic holographic reflection angle
    if (sheenRef.current) {
      const sheenAngle = 135 + s.rotZ * 2 + s.rotX;
      sheenRef.current.style.background = `linear-gradient(${sheenAngle}deg, rgba(255,255,255,0) 20%, rgba(255,255,255,0.18) 45%, rgba(168,85,247,0.25) 50%, rgba(59,130,246,0.2) 55%, rgba(255,255,255,0) 80%)`;
    }
  }, [isFlipped]);

  const wakePhysics = useCallback(() => {
    if (isRunningRef.current || !isVisibleRef.current) return;
    isRunningRef.current = true;

    const loop = () => {
      renderFrame();
      const s = stateRef.current;
      const hasMomentum = Math.abs(s.vx) > 0.05 || Math.abs(s.vy) > 0.05;
      const needsUpdate = s.isDragging || s.hovered || hasMomentum;

      if (needsUpdate && isVisibleRef.current) {
        animFrameRef.current = requestAnimationFrame(loop);
      } else {
        isRunningRef.current = false;
      }
    };
    animFrameRef.current = requestAnimationFrame(loop);
  }, [renderFrame]);

  // Viewport intersection observer: sleeps when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          wakePhysics();
        } else {
          isRunningRef.current = false;
          if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [wakePhysics]);

  useEffect(() => {
    wakePhysics();
  }, [isFlipped, wakePhysics]);

  // Pointer drag events
  // Touch: no drag, so the browser keeps vertical scroll (touch-pan-y). Only tap-to-flip.
  const handleTouchEnd = e => {
    const s = stateRef.current;
    window.removeEventListener('pointerup', handleTouchEnd);
    window.removeEventListener('pointercancel', handleTouchCancel);
    const moved = Math.abs(e.clientX - s.dragStartX) > 8 || Math.abs(e.clientY - s.dragStartY) > 8;
    if (!moved) setIsFlipped(prev => !prev);
  };

  const handleTouchCancel = () => {
    window.removeEventListener('pointerup', handleTouchEnd);
    window.removeEventListener('pointercancel', handleTouchCancel);
  };

  const handlePointerDown = e => {
    const s = stateRef.current;
    if (e.pointerType === 'touch') {
      s.dragStartX = e.clientX;
      s.dragStartY = e.clientY;
      window.addEventListener('pointerup', handleTouchEnd);
      window.addEventListener('pointercancel', handleTouchCancel);
      return;
    }
    e.preventDefault();
    s.isDragging = true;
    setIsDragging(true);

    s.dragStartX = e.clientX;
    s.dragStartY = e.clientY;
    s.dragCardStartX = s.x;
    s.dragCardStartY = s.y;

    s.lastPointerX = e.clientX;
    s.lastPointerY = e.clientY;
    s.lastPointerTime = performance.now();

    wakePhysics();

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerMove = e => {
    const s = stateRef.current;
    if (!s.isDragging) return;

    const deltaX = e.clientX - s.dragStartX;
    const deltaY = e.clientY - s.dragStartY;

    s.x = s.dragCardStartX + deltaX;
    s.y = Math.max(s.anchorY + 60, s.dragCardStartY + deltaY);

    // Calculate instantaneous velocity for throw/fling
    const now = performance.now();
    const dt = Math.max(1, now - s.lastPointerTime);
    s.vx = ((e.clientX - s.lastPointerX) / dt) * 14;
    s.vy = ((e.clientY - s.lastPointerY) / dt) * 14;

    s.lastPointerX = e.clientX;
    s.lastPointerY = e.clientY;
    s.lastPointerTime = now;

    wakePhysics();
  };

  const handlePointerUp = e => {
    const s = stateRef.current;
    const wasMoved =
      Math.abs(e.clientX - s.dragStartX) > 6 || Math.abs(e.clientY - s.dragStartY) > 6;

    s.isDragging = false;
    setIsDragging(false);

    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);

    wakePhysics();

    // If pointer didn't move significantly, treat as click to flip!
    if (!wasMoved) {
      setIsFlipped(prev => !prev);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col items-center justify-start select-none max-w-full overflow-visible ${className}`}
      style={{
        width: 320,
        height: 480,
        perspective: '1200px',
      }}
      onMouseEnter={() => {
        stateRef.current.hovered = true;
        wakePhysics();
      }}
      onMouseLeave={() => {
        stateRef.current.hovered = false;
      }}
    >
      {/* SVG Canvas for dynamic swinging strap */}
      <svg
        className="pointer-events-none absolute inset-0 z-0 overflow-visible"
        width="320"
        height="480"
        aria-hidden="true"
      >
        <defs>
          {/* Woven strap pattern */}
          <pattern
            id={`strap-weave-${name.toLowerCase().replace(/\s+/g, '-')}`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 4 L4 0 L8 4 L4 8 Z"
              fill={bandColor}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="0.8"
            />
          </pattern>
          <filter id={`strap-shadow-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="rgba(0,0,0,0.6)" />
          </filter>
        </defs>

        {/* Dynamic Bezier Woven Lanyard Band */}
        <path
          ref={strapPathRef}
          d="M 160 10 Q 160 95 160 180"
          fill="none"
          stroke={bandColor}
          strokeWidth="20"
          strokeLinecap="round"
          filter={`url(#strap-shadow-${name.toLowerCase().replace(/\s+/g, '-')})`}
        />

        {/* Inner fabric weave texture highlight */}
        <path
          d="M 160 10 Q 160 95 160 180"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Satin sheen center thread */}
        <path
          d="M 160 10 Q 160 95 160 180"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Top Wall Mounting Anchor Ring */}
        <circle cx="160" cy="10" r="10" fill="#0c0b16" stroke="#a855f7" strokeWidth="3" />
        <circle cx="160" cy="10" r="4" fill="#ffffff" opacity="0.9" />
      </svg>

      {/* 3D Physical Badge Container */}
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        className={`absolute z-10 cursor-grab active:cursor-grabbing will-change-transform touch-pan-y ${
          isDragging ? 'scale-[1.02]' : 'transition-transform duration-75'
        }`}
        style={{
          width: 240,
          height: 350,
          top: 180,
          transformStyle: 'preserve-3d',
          transformOrigin: 'top center',
        }}
      >
        {/* Metallic Swivel Clip Hardware at the top of the card */}
        <div
          className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
          style={{ transform: 'translateZ(12px)' }}
        >
          {/* Swivel Ring */}
          <div className="w-5 h-3 rounded-full border-2 border-zinc-300 bg-zinc-800 shadow-md" />
          {/* Carabiner Clip Body */}
          <div className="w-3.5 h-4.5 -mt-1 rounded-sm bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-sm border border-white/40" />
          {/* Card Slot Grip */}
          <div className="w-7 h-2 -mt-0.5 rounded-full bg-zinc-900 border border-zinc-500 shadow-inner" />
        </div>

        {/* Contact Drop Shadow on page */}
        <div
          className="pointer-events-none absolute -inset-2 rounded-2xl bg-black/40 blur-xl -z-10"
          style={{ transform: 'translateZ(-20px)' }}
        />

        {/* ============================================================== */}
        {/* FRONT FACE OF THE BADGE */}
        {/* ============================================================== */}
        <div
          className="absolute inset-0 rounded-2xl p-5 flex flex-col justify-between overflow-hidden border border-white/15 bg-gradient-to-b from-[#181628] via-[#110f1d] to-[#0a0914] shadow-2xl backface-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {/* Holographic Sheen Layer */}
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-0 z-10 opacity-70 mix-blend-overlay transition-opacity duration-300"
          />

          {/* Micro Grid Background Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)',
              backgroundSize: '12px 12px',
            }}
          />

          {/* Top Header: Brand */}
          <div className="relative z-10 flex items-center justify-between pt-1">
            <span className="text-[10px] font-semibold tracking-wider text-indigo-300 uppercase">
              INGENIERÍA
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-white/50 uppercase">
              SYNX LAB
            </span>
          </div>

          {/* Center Content: Avatar / Monogram & Name */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            {/* Holographic Ring Avatar */}
            <div className="relative mb-3 flex items-center justify-center">
              <div
                className="group w-18 h-18 rounded-2xl flex items-center justify-center overflow-hidden font-bold text-xl text-white shadow-xl border border-white/20"
                style={{
                  background: `linear-gradient(135deg, ${bandColor} 0%, #1e1b38 100%)`,
                }}
              >
                {resolvedPhoto && !imgError ? (
                  <img
                    src={resolvedPhoto}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-300"
                  />
                ) : (
                  initials
                )}
              </div>
              <div
                className="pointer-events-none absolute -inset-1 rounded-2xl border border-white/30 opacity-50 blur-[1px]"
                style={{
                  borderColor: accentColor,
                }}
              />
            </div>

            <h3 className="text-xl font-bold tracking-tight text-white capitalize leading-tight">
              {name}
            </h3>
            <p className="mt-1 text-xs font-medium text-purple-300 tracking-wide line-clamp-3">{role}</p>
            {specialty && (
              <div className="mt-2.5 inline-flex items-center px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-zinc-300">
                {specialty}
              </div>
            )}
          </div>

          {/* Bottom Footer: Barcode & Security Seal */}
          <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between">
            {/* Simulated Barcode */}
            <div className="flex items-end gap-[2px] h-5 opacity-70">
              {[4, 2, 5, 3, 2, 6, 2, 4, 3, 5, 2, 4, 2, 6, 3, 5, 2].map((h, i) => (
                <div
                  key={i}
                  className="w-[2px] bg-white rounded-xs"
                  style={{ height: `${h * 3}px` }}
                />
              ))}
            </div>

            <span className="text-[9px] text-zinc-400">Toca para voltear ↻</span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BACK FACE OF THE BADGE (Shown on click to flip) */}
        {/* ============================================================== */}
        <div
          className="absolute inset-0 rounded-2xl p-5 flex flex-col justify-between overflow-hidden border border-white/15 bg-gradient-to-b from-[#110f1f] via-[#0d0c18] to-[#08070f] shadow-2xl backface-hidden"
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {/* Magnetic Stripe on Top */}
          <div className="relative -mx-5 -mt-1 h-8 bg-black/80 border-y border-white/10 flex items-center px-4">
            <span className="text-[9px] tracking-wide text-zinc-500">SYNX LAB</span>
          </div>

          {/* Security Chip & NFC Symbol */}
          <div className="relative z-10 flex items-center justify-between mt-3">
            {/* Smartcard Chip Simulation */}
            <div className="w-9 h-7 rounded-md bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 p-[1px] shadow-sm">
              <div className="w-full h-full rounded-[5px] bg-amber-500/90 grid grid-cols-2 gap-[1px] p-[2px]">
                <div className="border-r border-b border-amber-700/60" />
                <div className="border-b border-amber-700/60" />
                <div className="border-r border-amber-700/60" />
                <div />
              </div>
            </div>

            {/* Contactless NFC Icon */}
            <svg
              className="w-5 h-5 text-white/50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
              />
            </svg>
          </div>

          {/* Verification Hash & Signature */}
          <div className="relative z-10 my-auto text-left space-y-2">
            <div>
              <span className="text-[9px] text-zinc-400 block">Integrante del equipo</span>
              <span className="text-sm font-semibold text-white tracking-wide">{name}</span>
            </div>
            <p className="text-[9px] text-zinc-400 leading-relaxed">
              Propiedad de SYNX LAB. Uso exclusivo en despliegues e infraestructura de clientes.
            </p>
          </div>

          {/* Bottom Flip back prompt */}
          <div className="relative z-10 pt-2 border-t border-white/10 text-center">
            <span className="text-[9px] text-purple-400 hover:text-white transition-colors">
              ↺ Toca para ver frente
            </span>
          </div>
        </div>
      </div>

      {/* Helpful Hint beneath the card */}
      <div className="absolute bottom-2 text-center pointer-events-none">
        <p className="text-[11px] font-medium text-zinc-400 tracking-wide">
          Arrastra o lanza • Clic para voltear
        </p>
      </div>
    </div>
  );
}
