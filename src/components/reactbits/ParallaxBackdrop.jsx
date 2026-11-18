export default function ParallaxBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06060e] select-none"
    >
      {/* Patrón de puntos ultra sutil con máscara de desvanecimiento */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 85% 85% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 85% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Orbe 1: Índigo profundo */}
      <div
        className="absolute -top-24 -left-24 h-[560px] w-[560px] rounded-full blur-[140px] animate-[aurora_18s_ease-in-out_infinite_alternate]"
        style={{
          background: 'rgba(79, 70, 229, 0.14)',
        }}
      />

      {/* Orbe 2: Violeta atmosférico */}
      <div
        className="absolute top-[28%] -right-32 h-[620px] w-[620px] rounded-full blur-[140px] animate-[aurora_18s_ease-in-out_infinite_alternate]"
        style={{
          background: 'rgba(139, 92, 246, 0.11)',
          animationDelay: '-6s',
        }}
      />

      {/* Orbe 3: Cian oscuro */}
      <div
        className="absolute -bottom-32 left-[18%] h-[540px] w-[540px] rounded-full blur-[140px] animate-[aurora_18s_ease-in-out_infinite_alternate]"
        style={{
          background: 'rgba(14, 165, 233, 0.07)',
          animationDelay: '-12s',
        }}
      />
    </div>
  )
}
