import { createContext, useContext, useEffect, useState } from 'react'

const AppSettingsContext = createContext(null)

export function AppSettingsProvider({ children }) {
  const [language, setLanguage] = useState('es')

  useEffect(() => {
    document.documentElement.lang = language === 'es' ? 'es-MX' : 'en'
  }, [language])

  return (
    <AppSettingsContext.Provider value={{ language, setLanguage }}>
      {children}
    </AppSettingsContext.Provider>
  )
}

export function useAppSettings() {
  const ctx = useContext(AppSettingsContext)
  if (!ctx) throw new Error('useAppSettings must be used within AppSettingsProvider')
  return ctx
}
