import { useEffect, useState } from 'react'

export function navigate(path) {
  if (window.location.pathname === path) return
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}

export function useRoute() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return path
}

export function navigateToHash(hash) {
  return (e) => {
    e.preventDefault()
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

export function Link({ to, children, className, onClick }) {
  const handleClick = (e) => {
    e.preventDefault()
    onClick?.()
    navigate(to)
  }
  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
