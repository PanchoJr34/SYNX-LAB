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

      {/* Resplandor índigo sutil, estático, arriba */}
      <div
        className="absolute -top-40 left-1/2 h-[360px] w-[640px] -translate-x-1/2 rounded-full blur-[64px] md:h-[480px] md:w-[900px] md:blur-[140px]"
        style={{ background: 'rgba(79, 70, 229, 0.14)' }}
      />
    </div>
  )
}
