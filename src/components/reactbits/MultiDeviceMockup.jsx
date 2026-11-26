import { useEffect, useState } from 'react'
import { Layers } from 'lucide-react'
import SmartImage from './SmartImage'
import { cn } from '../../lib/cn'

// Solo mostramos el celular si la imagen secundaria es vertical (captura de móvil).
// Una captura de escritorio dentro del celular se ve apretada y cortada.
function usePortraitImage(src) {
  const [result, setResult] = useState({ src: null, portrait: false })
  useEffect(() => {
    if (!src) return undefined
    let alive = true
    const img = new Image()
    img.onload = () => {
      if (alive) setResult({ src, portrait: img.naturalHeight > img.naturalWidth })
    }
    img.onerror = () => {
      if (alive) setResult({ src, portrait: false })
    }
    img.src = src
    return () => {
      alive = false
    }
  }, [src])
  return result.src === src && result.portrait
}

export default function MultiDeviceMockup({
  primarySrc,
  secondarySrc,
  fallbackSrc = '',
  alt = '',
  badge = '',
  stageGradient = 'from-[#eef0ff] via-[#e0e5ff] to-[#c7d2fe]',
  compact = false,
}) {
  const mobileSrc = secondarySrc && secondarySrc !== primarySrc ? secondarySrc : null
  const showPhone = usePortraitImage(mobileSrc)

  return (
    <div
      className={cn(
        'relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br select-none',
        stageGradient,
        compact ? 'aspect-[16/10] p-3.5 sm:p-4' : 'aspect-[16/11] p-5 sm:p-6'
      )}
    >
      {/* Brillo radial de estudio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.85),transparent_65%)]"
      />

      {badge && (
        <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-[#11111a]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-200 shadow-sm backdrop-blur-sm">
          {badge}
        </span>
      )}

      {/* Composición Monitor / Laptop + Smartphone */}
      <div className="relative z-10 flex w-full max-w-[92%] items-end justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {/* Monitor / Laptop Principal */}
        <div className={cn('relative', showPhone ? 'w-[84%] mr-[8%]' : 'w-[94%]')}>
          <div className="overflow-hidden rounded-t-lg border-[3px] border-[#181824] bg-[#0d0d14] shadow-[0_20px_40px_-12px_rgba(15,23,42,0.48)]">
            {/* Barra superior sutil de pantalla */}
            <div className="flex h-3 items-center justify-center bg-[#181824] px-2">
              <span className="h-1 w-1 rounded-full bg-zinc-500" />
            </div>
            <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-900">
              <SmartImage
                src={primarySrc}
                fallbackSrc={fallbackSrc}
                alt={alt}
                icon={Layers}
                label={alt}
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>
          </div>
          {/* Base metálica de Laptop/Monitor */}
          <div className="mx-auto h-2 w-[106%] -ml-[3%] rounded-b-md bg-gradient-to-b from-[#2e3044] to-[#181824] shadow-md" />
        </div>

        {/* Smartphone Superpuesto a la Derecha (solo con captura vertical) */}
        {showPhone && (
        <div className="absolute -bottom-1 right-0 z-20 w-[26%] overflow-hidden rounded-[12px] border-[2.5px] border-[#14141f] bg-[#0d0d14] shadow-[0_18px_35px_rgba(15,23,42,0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex h-2.5 items-center justify-center bg-[#14141f]">
            <span className="h-0.5 w-4 rounded-full bg-zinc-600" />
          </div>
          <div className="aspect-[9/17] w-full overflow-hidden bg-zinc-900">
            <SmartImage
              src={mobileSrc}
              fallbackSrc={fallbackSrc}
              alt={`${alt} móvil`}
              icon={Layers}
              label={alt}
              imgClassName="h-full w-full object-cover object-top"
            />
          </div>
        </div>
        )}
      </div>
    </div>
  )
}
