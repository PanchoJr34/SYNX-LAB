import { useEffect, useState } from 'react'

function normalizePath(rawPath) {
  if (!rawPath || rawPath === '/') return '/'
  return rawPath.replace(/\/+$/, '')
}

export function navigate(path) {
  const cleanPath = normalizePath(path)
  if (normalizePath(window.location.pathname) === cleanPath && !window.location.hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.history.pushState({}, '', cleanPath)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function useRoute() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return path
}

export function navigateToHash(hash) {
  return (e) => {
    e.preventDefault()
    const targetId = hash.replace(/^\/?#/, '')

    // If the target element exists on the current page (e.g. #contact on a service page), scroll directly to it
    const existingEl = document.getElementById(targetId)
    if (existingEl && (targetId === 'contact' || targetId === 'contacto' || normalizePath(window.location.pathname) === '/')) {
      existingEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    if (normalizePath(window.location.pathname) !== '/') {
      window.history.pushState({}, '', '/')
      window.dispatchEvent(new PopStateEvent('popstate'))
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      // Home renders after the route change; wait until the target section exists,
      // then scroll (and re-align once more after images/layout settle).
      window.scrollTo({ top: 0 })
      const startedAt = Date.now()
      const tryScroll = () => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 700)
          return
        }
        if (Date.now() - startedAt < 3000) requestAnimationFrame(tryScroll)
      }
      requestAnimationFrame(tryScroll)
    } else {
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }
}

export function Link({ to, children, className, onClick, ...rest }) {
  const handleClick = (e) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return
    }
    e.preventDefault()
    onClick?.(e)
    navigate(to)
  }
  return (
    <a href={to} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  )
}
