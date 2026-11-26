import { cn } from '../../lib/cn'

/**
 * SYNX LAB - Set de Íconos Propios de Identidad Industrial
 * Trazo: 1.5, terminaciones redondeadas (strokeLinecap="round", strokeLinejoin="round").
 * Tono principal: stroke="currentColor" (hereda color de contenedor o prop className).
 * Acento secundario: color champagne (#e6d5b8 vía token text-champagne o accentClassName).
 * Cuadrícula de diseño: 24x24 viewBox.
 */

export function IconMedida({
  size = 24,
  className,
  accentClassName = 'text-champagne',
  ...props
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : (props['aria-hidden'] ?? 'true')}
      className={cn('shrink-0 select-none', className)}
      {...props}
    >
      {/* Escuadra técnica de taller con marcas milimétricas de calibración */}
      <path d="M 3 3 V 21 H 21" />
      <path d="M 7 3 V 17 H 21" />
      <path d="M 3 3 H 7" />
      <path d="M 21 17 V 21" />
      <path d="M 7 7 H 4.5" />
      <path d="M 7 11 H 3.5" />
      <path d="M 7 15 H 4.5" />
      <path d="M 11 17 V 19.5" />
      <path d="M 15 17 V 20.5" />
      <path d="M 19 17 V 19.5" />

      {/* Pieza mecánica de precisión / engrane de ajuste a medida */}
      <circle cx="14.5" cy="9.5" r="3.2" />
      <path d="M 14.5 4.5 V 6.3" />
      <path d="M 14.5 12.7 V 14.5" />
      <path d="M 9.5 9.5 H 11.3" />
      <path d="M 17.7 9.5 H 19.5" />
      <path d="M 11 6 L 12.3 7.3" />
      <path d="M 18 13 L 16.7 11.7" />
      <path d="M 11 13 L 12.3 11.7" />
      <path d="M 18 6 L 16.7 7.3" />

      {/* Cota dimensional de tolerancia exacta */}
      <path d="M 9.5 3.5 H 19.5" />
      <path d="M 9.5 2.5 V 4.5" />
      <path d="M 19.5 2.5 V 4.5" />

      {/* Acentos champagne: punto de tolerancia y centro de rotación */}
      <circle
        cx="14.5"
        cy="9.5"
        r="1.5"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
      <circle
        cx="14.5"
        cy="3.5"
        r="0.9"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function IconAcompanamiento({
  size = 24,
  className,
  accentClassName = 'text-champagne',
  ...props
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : (props['aria-hidden'] ?? 'true')}
      className={cn('shrink-0 select-none', className)}
      {...props}
    >
      {/* Casco de supervisión técnica en planta */}
      <path d="M 10.5 4 V 2.5 H 13.5 V 4" />
      <path d="M 4.5 12 C 4.5 6.5 7.8 4 12 4 C 16.2 4 19.5 6.5 19.5 12" />
      <path d="M 3 12.5 C 3 12 3.5 12 4 12 H 20 C 20.5 12 21 12 21 12.5 C 21 13.5 20 14 18.5 14 H 5.5 C 4 14 3 13.5 3 12.5 Z" />

      {/* Check de validación técnica en el casco (acento champagne) */}
      <path
        d="M 9.5 8.5 L 11.5 10.5 L 15.5 6.5"
        className={accentClassName}
        stroke="currentColor"
      />

      {/* Trayectoria de inicio a meta (de principio a fin) */}
      <path d="M 5.5 19 H 18.5" />
      <path d="M 16.5 17.5 L 18.5 19 L 16.5 20.5" />
      <circle cx="4" cy="19" r="1.5" />
      <circle cx="20" cy="19" r="1.5" />
      <circle
        cx="12"
        cy="19"
        r="1"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function IconResultados({
  size = 24,
  className,
  accentClassName = 'text-champagne',
  ...props
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : (props['aria-hidden'] ?? 'true')}
      className={cn('shrink-0 select-none', className)}
      {...props}
    >
      {/* Arco de tacómetro / medidor de ciclos y tiempos muertos */}
      <path d="M 5.5 19 A 8.5 8.5 0 1 1 18.5 19" />
      <path d="M 6.5 15.5 L 8 15" />
      <path d="M 6 10.5 L 8 11" />
      <path d="M 12 5 V 7" />
      <path d="M 18 10.5 L 16 11" />

      {/* Eje y aguja indicadora en zona de alto rendimiento */}
      <circle cx="12" cy="13.5" r="2" />
      <path d="M 12 13.5 L 16.5 9" />

      {/* Flecha de tendencia ascendente / optimización */}
      <path d="M 15 4 H 21 V 10" />
      <path d="M 21 4 L 14.5 10.5" />

      {/* Base digital / calibración */}
      <path d="M 9 19 H 15" />

      {/* Acento champagne: nodo objetivo de eficiencia alcanzada */}
      <circle
        cx="16.5"
        cy="9"
        r="1.5"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function IconAutomatizacion({
  size = 24,
  className,
  accentClassName = 'text-champagne',
  ...props
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : (props['aria-hidden'] ?? 'true')}
      className={cn('shrink-0 select-none', className)}
      {...props}
    >
      {/* Engrane industrial de transmisión */}
      <circle cx="10.5" cy="13.5" r="4.5" />
      <circle cx="10.5" cy="13.5" r="2" />
      <path d="M 10.5 7 V 9" />
      <path d="M 10.5 18 V 20" />
      <path d="M 4 13.5 H 6" />
      <path d="M 15 13.5 H 17" />
      <path d="M 5.9 8.9 L 7.3 10.3" />
      <path d="M 13.7 16.7 L 15.1 18.1" />
      <path d="M 5.9 18.1 L 7.3 16.7" />
      <path d="M 13.7 10.3 L 15.1 8.9" />

      {/* Chispa de inteligencia / automatización de procesos (acento champagne) */}
      <path
        d="M 19 2 C 19 4 20.3 5.5 22.5 5.5 C 20.3 5.5 19 7 19 9 C 19 7 17.7 5.5 15.5 5.5 C 17.7 5.5 19 4 19 2 Z"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
      <circle
        cx="14"
        cy="2.5"
        r="1"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
      <circle
        cx="22"
        cy="10"
        r="0.75"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function IconPlanta({
  size = 24,
  className,
  accentClassName = 'text-champagne',
  ...props
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : (props['aria-hidden'] ?? 'true')}
      className={cn('shrink-0 select-none', className)}
      {...props}
    >
      {/* Nave industrial con techo en diente de sierra (sawtooth) */}
      <path d="M 2 20 H 22" />
      <path d="M 3 20 V 12 L 7.5 7.5 V 12 L 12 7.5 V 12 H 21 V 20" />

      {/* Chimenea / conducto de extracción industrial */}
      <path d="M 17 12 V 5 H 20 V 12" />
      <path d="M 16.5 5 H 20.5" />

      {/* Ventanales de luz cenital en diente de sierra */}
      <path d="M 7.5 9 V 11" />
      <path d="M 12 9 V 11" />

      {/* Portón de carga / maniobras en planta */}
      <path d="M 8.5 20 V 15.5 H 12.5 V 20" />
      <path d="M 8.5 17 H 12.5" />
      <path d="M 8.5 18.5 H 12.5" />

      {/* Baliza de estado operativo en planta (acento champagne) */}
      <circle
        cx="18.5"
        cy="3.25"
        r="1.25"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
      <path d="M 16.5 3.25 H 15.5" />
      <path d="M 21.5 3.25 H 20.5" />
    </svg>
  )
}

export function IconWeb({
  size = 24,
  className,
  accentClassName = 'text-champagne',
  ...props
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : (props['aria-hidden'] ?? 'true')}
      className={cn('shrink-0 select-none', className)}
      {...props}
    >
      {/* Ventana de navegador web industrial */}
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <line x1="3" y1="8.5" x2="21" y2="8.5" />

      {/* Controles de ventana (con acento champagne en estado) */}
      <circle cx="5.5" cy="6.25" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="8" cy="6.25" r="0.75" fill="currentColor" stroke="none" />
      <circle
        cx="10.5"
        cy="6.25"
        r="0.75"
        className={accentClassName}
        fill="currentColor"
        stroke="none"
      />
      <path d="M 13.5 6.25 H 18.5" />

      {/* Barra lateral y módulos operativos */}
      <line x1="8" y1="8.5" x2="8" y2="20" />
      <path d="M 5 11.5 H 6.5" />
      <path d="M 5 14 H 6.5" />
      <path d="M 5 16.5 H 6.5" />

      {/* Consola y métricas en viewport */}
      <path d="M 11 12.5 L 13 14 L 11 15.5" />
      <path
        d="M 14.5 15.5 H 18"
        className={accentClassName}
        stroke="currentColor"
      />
      <path d="M 11 18 H 17" />
    </svg>
  )
}

// Aliases para máxima legibilidad semántica
export {
  IconMedida as IconCustomFit,
  IconAcompanamiento as IconEndToEnd,
  IconResultados as IconMetrics,
}

// Diccionario agrupado
export const SynxIcons = {
  medida: IconMedida,
  acompanamiento: IconAcompanamiento,
  resultados: IconResultados,
  automatizacion: IconAutomatizacion,
  planta: IconPlanta,
  web: IconWeb,
}

export default SynxIcons
