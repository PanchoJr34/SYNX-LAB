export default function HexPattern({ className = '' }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`}>
      <defs>
        <pattern
          id="hex-watermark"
          width="56"
          height="97"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(1)"
        >
          <path
            d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z"
            fill="none"
            stroke="#1e40af"
            strokeWidth="1.5"
          />
          <path
            d="M28 32.5 L56 48.5 L56 80.5 L28 96.5 L0 80.5 L0 48.5 Z"
            fill="none"
            stroke="#1e40af"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hex-watermark)" opacity="0.03" />
    </svg>
  )
}
