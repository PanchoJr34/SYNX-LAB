// Crop window over /NexoLogo.png (1254x1254): isolates the infinity-ribbon
// mark, excluding the "NexoCore" wordmark and tagline baked into the image.
const CROP = { left: 260, top: 175, width: 730, height: 505 }
const SRC_W = 1254
const SRC_H = 1254

export default function NexoLogo({ size = 32, className = '' }) {
  const scale = size / CROP.height
  const width = CROP.width * scale

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden ${className}`}
      style={{ width, height: size }}
    >
      <img
        src="/NexoLogo.png"
        alt="NexoCore"
        className="absolute max-w-none"
        style={{
          width: SRC_W * scale,
          height: SRC_H * scale,
          left: -CROP.left * scale,
          top: -CROP.top * scale,
        }}
      />
    </span>
  )
}
