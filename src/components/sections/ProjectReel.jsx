import { useCallback, useMemo, useState } from 'react'
import CurvedProjectReel from '../reactbits/CurvedProjectReel'
import { PROJECTS } from '../../content/projects'
import { useAppSettings } from '../../context/AppSettings'

const COPY = {
  es: { lines: ['Buen trabajo.', 'Otras perspectivas.'], hint: 'Desliza o arrastra para explorar' },
  en: { lines: ['Good work.', 'Different perspectives.'], hint: 'Scroll or drag to explore' },
}

export default function ProjectReel() {
  const { language } = useAppSettings()
  const copy = COPY[language] || COPY.es
  const [fallback, setFallback] = useState(false)
  const onUnsupported = useCallback(() => setFallback(true), [])

  const items = useMemo(
    () =>
      PROJECTS.map((p) => ({
        name: language === 'en' ? p.titleEn : p.title,
        category: language === 'en' ? p.categoryEn : p.categoryEs,
        cover: p.images[0],
      })),
    [language],
  )

  return (
    <section
      id="perspectivas"
      aria-labelledby="reel-heading"
      className={`relative overflow-hidden ${fallback ? 'py-20' : 'min-h-svh'}`}
    >
      <h2
        id="reel-heading"
        className={`font-display pointer-events-none z-0 flex flex-col items-center justify-center px-4 text-center font-bold leading-[0.95] tracking-[-0.045em] text-white ${
          fallback ? 'relative mb-12' : 'absolute inset-0'
        }`}
        style={{ fontSize: 'clamp(2.5rem, 9vw, 8rem)' }}
      >
        <span className="block">{copy.lines[0]}</span>
        <span className="block">{copy.lines[1]}</span>
      </h2>
      <div className={fallback ? 'relative z-10' : 'contents'}>
        <CurvedProjectReel items={items} language={language} onUnsupported={onUnsupported} className="z-10" />
      </div>
      {!fallback && (
        <p className="pointer-events-none absolute inset-x-0 bottom-6 z-20 text-center text-xs text-zinc-500">
          {copy.hint}
        </p>
      )}
    </section>
  )
}
