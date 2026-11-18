import { useState } from 'react'
import { cn } from '../../lib/cn'

function ShapeSvg({ variant = 'sphere' }) {
  if (variant === 'star') {
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_18px_28px_rgba(88,86,214,0.45)]" aria-hidden="true">
        <defs>
          <linearGradient id="synxStarGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0e7ff" />
            <stop offset="45%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#4338ca" />
          </linearGradient>
          <linearGradient id="synxStarGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="55%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>
        <polygon points="60,6 76,44 114,60 76,76 60,114 44,76 6,60 44,44" fill="url(#synxStarGradA)" />
        <polygon points="60,18 71,49 102,60 71,71 60,102 49,71 18,60 49,49" fill="url(#synxStarGradB)" opacity="0.85" />
        <circle cx="60" cy="60" r="14" fill="#eef2ff" opacity="0.65" />
      </svg>
    )
  }

  if (variant === 'hex') {
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_18px_28px_rgba(88,86,214,0.45)]" aria-hidden="true">
        <defs>
          <linearGradient id="synxHexTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0e7ff" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id="synxHexLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#4338ca" />
          </linearGradient>
          <linearGradient id="synxHexRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
        </defs>
        <polygon points="60,10 106,36 60,62 14,36" fill="url(#synxHexTop)" />
        <polygon points="14,36 60,62 60,110 14,84" fill="url(#synxHexLeft)" />
        <polygon points="106,36 60,62 60,110 106,84" fill="url(#synxHexRight)" />
      </svg>
    )
  }

  // Default: Ribbed 3D Sphere (Esfera estriada iridiscente como en sourcecode.mx)
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_18px_28px_rgba(88,86,214,0.45)]" aria-hidden="true">
      <defs>
        <radialGradient id="synxSphereCore" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e0e7ff" />
          <stop offset="40%" stopColor="#a5b4fc" />
          <stop offset="75%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#312e81" />
        </radialGradient>
        <clipPath id="synxSphereClip">
          <circle cx="60" cy="60" r="48" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="48" fill="url(#synxSphereCore)" />
      <g clipPath="url(#synxSphereClip)" stroke="#1e1b4b" strokeWidth="2.5" fill="none" opacity="0.45">
        <ellipse cx="60" cy="24" rx="52" ry="10" />
        <ellipse cx="60" cy="38" rx="52" ry="12" />
        <ellipse cx="60" cy="52" rx="52" ry="13" />
        <ellipse cx="60" cy="66" rx="52" ry="13" />
        <ellipse cx="60" cy="80" rx="52" ry="12" />
        <ellipse cx="60" cy="94" rx="52" ry="10" />
      </g>
      <ellipse cx="44" cy="36" rx="16" ry="8" transform="rotate(-25 44 36)" fill="#ffffff" opacity="0.35" />
    </svg>
  )
}

export default function FloatingShape({
  src = '',
  variant = 'sphere',
  className = '',
  delay = '0s',
}) {
  const [imgOk, setImgOk] = useState(false)
  const [imgErr, setImgErr] = useState(false)
  // /images/shapes/ no existe: se ignora y se dibuja el SVG interno.
  const useImage = Boolean(src) && !src.startsWith('/images/shapes/')

  return (
    <div
      aria-hidden="true"
      style={{ animationDelay: delay }}
      className={cn(
        'pointer-events-none absolute hidden xl:block w-28 h-28 opacity-80 animate-[float_8s_ease-in-out_infinite] select-none z-0',
        className
      )}
    >
      {useImage && !imgErr && (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={() => setImgOk(true)}
          onError={() => setImgErr(true)}
          className={cn(
            'h-full w-full object-contain transition-opacity duration-300',
            imgOk ? 'opacity-100' : 'opacity-0 absolute inset-0'
          )}
        />
      )}
      {(!imgOk || imgErr) && <ShapeSvg variant={variant} />}
    </div>
  )
}
