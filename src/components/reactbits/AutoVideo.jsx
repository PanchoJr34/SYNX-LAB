import React, { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'

/**
 * AutoVideo: reproduce video en bucle solo cuando está visible en pantalla,
 * se pausa fuera de vista, respeta prefers-reduced-motion y muestra poster
 * como respaldo si el video falla o no debe reproducirse.
 */
export default function AutoVideo({
  src,
  poster,
  fit = 'contain',
  aspectRatio = '10/3',
  className = '',
  videoClassName = '',
  imgClassName = '',
}) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  // Detectar preferencia de movimiento reducido
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener?.('change', handleChange)
    return () => mediaQuery.removeEventListener?.('change', handleChange)
  }, [])

  // Observer para lazy-loading y reproducción según visibilidad
  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          setIsVisible(true)
        } else {
          setIsVisible(false)
        }
      },
      {
        rootMargin: '150px 0px',
        threshold: 0.15,
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Control de play / pause según visibilidad y estado de la pestaña
  useEffect(() => {
    const video = videoRef.current
    if (!video || prefersReducedMotion || hasError) return

    if (isVisible && document.visibilityState === 'visible') {
      const playPromise = video.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Si el navegador bloquea autoplay, permanece en espera sin romper UI
        })
      }
    } else {
      video.pause()
    }
  }, [isVisible, prefersReducedMotion, hasError])

  // Pausar si el usuario cambia de pestaña
  useEffect(() => {
    const handleVisibilityChange = () => {
      const video = videoRef.current
      if (!video || prefersReducedMotion || hasError) return

      if (document.visibilityState === 'visible' && isVisible) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () =>
      document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [isVisible, prefersReducedMotion, hasError])

  const objectFitClass = fit === 'cover' ? 'object-cover' : 'object-contain'

  // Si el usuario prefiere movimiento reducido o falló el video, mostramos el poster con object-contain
  if ((prefersReducedMotion || hasError) && poster) {
    return (
      <div
        ref={containerRef}
        style={{ aspectRatio }}
        className={cn(
          'relative flex w-full items-center justify-center overflow-hidden bg-black/60',
          className
        )}
      >
        <img
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className={cn(
            'h-full w-full select-none',
            objectFitClass,
            imgClassName
          )}
        />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      style={{ aspectRatio }}
      className={cn(
        'relative flex w-full items-center justify-center overflow-hidden bg-black/60',
        className
      )}
    >
      {shouldLoad && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          loop
          autoPlay={false}
          preload="metadata"
          aria-hidden="true"
          onError={() => setHasError(true)}
          className={cn(
            'h-full w-full select-none',
            objectFitClass,
            videoClassName
          )}
        />
      )}
    </div>
  )
}
