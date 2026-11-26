import { useEffect, useRef, useState } from 'react'
import './LoopingBlobButton.css'

export default function LoopingBlobButton({
  href = '#',
  onClick,
  label = '',
  className = '',
  ...rest
}) {
  const buttonRef = useRef(null)
  const lastPointerTypeRef = useRef('mouse')
  const [isActive, setIsActive] = useState(false)
  const [isPaused, setIsPaused] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  )

  // Pause animation when the document is hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  // Deactivate when tapping outside on touch devices
  useEffect(() => {
    if (!isActive) return
    const handleOutsidePointer = (e) => {
      if (buttonRef.current && !buttonRef.current.contains(e.target)) {
        setIsActive(false)
      }
    }
    document.addEventListener('pointerdown', handleOutsidePointer)
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer)
    }
  }, [isActive])

  const handlePointerDown = (e) => {
    lastPointerTypeRef.current = e.pointerType || 'mouse'
  }

  const handleClick = (e) => {
    const pointerType = e.nativeEvent?.pointerType || lastPointerTypeRef.current
    const isTouch = pointerType === 'touch'

    // Touch devices: first tap activates the blob loop animation, second tap navigates
    if (isTouch && !isActive) {
      e.preventDefault()
      setIsActive(true)
      return
    }

    onClick?.(e)
  }

  const handleKeyDown = (e) => {
    // Space toggles active state
    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault()
      setIsActive((prev) => !prev)
    }
    // Enter key navigates normally without prevention; focus already activates animation
  }

  return (
    <a
      ref={buttonRef}
      href={href}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      aria-label={label}
      data-active={isActive ? 'true' : undefined}
      className={`lbb-btn font-display ${isPaused ? 'lbb-paused' : ''} ${className}`.trim()}
      {...rest}
    >
      {/* Rest state label: legible, centered, fades out in 100ms on activation */}
      <span className="lbb-rest-label">
        <span>{label}</span>
        <span className="lbb-arrow" aria-hidden="true">
          ↗
        </span>
      </span>

      {/* Marquee loop tilted -2.75deg */}
      <span className="lbb-marquee-wrapper" aria-hidden="true">
        <span className="lbb-track">
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="lbb-group" aria-hidden="true">
              <span className="lbb-group-text">{label}</span>
              <span className="lbb-star" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </span>
      </span>
    </a>
  )
}
