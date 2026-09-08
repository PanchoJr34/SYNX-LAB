import { useEffect, useState } from 'react'
import { useAppSettings } from '../context/AppSettings'

// Reads/increments a visit counter via a Firebase Cloud Function (see /functions/index.js).
// Configure VITE_VISIT_COUNTER_URL in your .env once the function is deployed.
// Increments once per browser session (sessionStorage), not on every render/refresh.
const ENDPOINT = import.meta.env.VITE_VISIT_COUNTER_URL
const SESSION_FLAG = 'nexocore_visit_counted'

const LABEL = { es: 'Visitas al sitio', en: 'Site visits' }

export default function VisitCounter() {
  const { language } = useAppSettings()
  const [count, setCount] = useState(null)

  useEffect(() => {
    if (!ENDPOINT) return // not configured yet — render nothing

    const alreadyCounted = sessionStorage.getItem(SESSION_FLAG)
    const url = alreadyCounted ? `${ENDPOINT}?increment=false` : ENDPOINT

    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.count != null) setCount(data.count)
        if (!alreadyCounted) sessionStorage.setItem(SESSION_FLAG, '1')
      })
      .catch(() => {
        // Fails silently — counter is decorative, never blocks the page.
      })
  }, [])

  if (!ENDPOINT || count === null) return null

  return (
    <span className="font-mono text-xs text-slate-500 dark:text-slate-500">
      {LABEL[language]}: {count.toLocaleString(language === 'es' ? 'es-MX' : 'en-US')}
    </span>
  )
}
