import { useState } from 'react'
import { Box } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function SmartImage({
  src,
  fallbackSrc = '',
  alt = '',
  icon: Icon = Box,
  label = '',
  className = '',
  imgClassName = '',
}) {
  const [stage, setStage] = useState('primary') // 'primary' | 'fallback' | 'skeleton'
  const [prevSrc, setPrevSrc] = useState(src)

  // Reinicia el estado cuando cambia la fuente.
  if (prevSrc !== src) {
    setPrevSrc(src)
    setStage('primary')
  }

  const activeSrc =
    stage === 'primary' ? src : stage === 'fallback' ? fallbackSrc : ''

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
      setStage('fallback')
    } else {
      setStage('skeleton')
    }
  }

  if (!activeSrc || stage === 'skeleton') {
    return (
      <div
        role="img"
        aria-label={alt || label || 'Vista previa arquitectónica'}
        className={cn(
          'relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-zinc-900/60 text-zinc-400 select-none',
          className
        )}
      >
        {/* Esqueleto arquitectónico minimalista */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12),transparent_70%)]"
        />
        <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300 shadow-inner">
            <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
          </span>
          {label && (
            <span className="font-mono text-[11px] text-zinc-400">
              {label}
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={handleError}
      className={cn('h-full w-full object-cover', imgClassName)}
    />
  )
}
