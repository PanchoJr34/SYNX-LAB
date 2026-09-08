export default function NexoLogo({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`shrink-0 text-slate-900 dark:text-white ${className}`}
      aria-hidden="true"
    >
      <path
        d="M50 4 L91 27 L91 73 L50 96 L9 73 L9 27 Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M32 68 L32 32 L68 68 L68 32"
        stroke="#00E5FF"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
