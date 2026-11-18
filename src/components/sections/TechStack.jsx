import { useAppSettings } from '../../context/AppSettings'
import LogoLoop from '../reactbits/LogoLoop'

const TECH_LOGOS = [
  { title: 'Python', slug: 'python' },
  { title: 'React', slug: 'react' },
  { title: 'Node.js', slug: 'nodedotjs' },
  { title: 'TypeScript', slug: 'typescript' },
  { title: 'Laravel', slug: 'laravel' },
  { title: 'MySQL', slug: 'mysql' },
  { title: 'AWS', slug: 'aws' },
  { title: 'Google Cloud', slug: 'googlecloud' },
  { title: 'Microsoft Azure', slug: 'azure' },
  { title: 'Cloudflare', slug: 'cloudflare' },
  { title: 'Docker', slug: 'docker' },
  { title: 'Firebase', slug: 'firebase' },
  { title: 'Power BI', slug: 'powerbi' },
  { title: 'Android', slug: 'android' },
  { title: 'Tauri', slug: 'tauri' },
  { title: 'Electron', slug: 'electron' },
].map((item) => ({
  src: `/icons/tech/${item.slug}.svg`,
  alt: item.title,
  title: item.title,
}))

export function TechStack() {
  const { language } = useAppSettings()
  const label =
    language === 'en'
      ? 'Technologies and cloud platforms we deploy in production'
      : 'Tecnologías e infraestructura cloud que desplegamos en producción'

  return (
    <section
      aria-label={label}
      className="border-y border-white/[0.06] bg-white/[0.015] backdrop-blur-md py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">
          {label}
        </p>
        <div
          className="overflow-hidden py-1 opacity-75"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <LogoLoop
            logos={TECH_LOGOS}
            speed={36}
            direction="left"
            logoHeight={26}
            gap={44}
            pauseOnHover
            ariaLabel={label}
          />
        </div>
      </div>
    </section>
  )
}

export default TechStack
