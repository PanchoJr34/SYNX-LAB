import { cn } from '../../lib/cn'

const CLOUD_LOGOS = [
  {
    name: 'AWS',
    logo: '/images/cloud/aws-logo-transparent.png',
  },
  {
    name: 'Google Cloud',
    logo: '/images/cloud/google-cloud-logo-transparent.png',
  },
  {
    name: 'Microsoft Azure',
    logo: '/images/cloud/azure-logo-transparent.png',
  },
  {
    name: 'Power BI',
    logo: '/icons/tech/powerbi.svg',
  },
]

export default function CloudInteractiveConsole({ className = '' }) {
  return (
    <div
      className={cn(
        'relative w-full rounded-2xl border hairline bg-obsidian/90 p-3 sm:p-3.5 overflow-hidden flex flex-col gap-3 text-left',
        className
      )}
    >
      {/* Video de nubes completo sin recortar y con altura garantizada */}
      <div className="relative aspect-[16/9] sm:aspect-[16/8] min-h-[200px] sm:min-h-[230px] w-full overflow-hidden rounded-xl border hairline bg-black shadow-inner flex items-center justify-center">
        <video
          src="/videos/nubes.webm"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-contain"
        />
      </div>

      {/* Logotipos oficiales con fondo transparente */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {CLOUD_LOGOS.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center justify-center gap-1.5 rounded-xl border hairline bg-surface/75 px-3 py-2.5 transition-all duration-200 hover:border-champagne/40 hover:bg-surface/95"
          >
            <div className="h-7 w-full flex items-center justify-center">
              <img
                src={item.logo}
                alt={item.name}
                className="max-h-full max-w-full object-contain filter drop-shadow"
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="font-display text-xs font-semibold text-silver truncate">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
