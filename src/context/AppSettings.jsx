import { createContext, useContext, useEffect, useState } from 'react'

const AppSettingsContext = createContext(null)

export function AppSettingsProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [language, setLanguage] = useState('es')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  return (
    <AppSettingsContext.Provider value={{ isDarkMode, setIsDarkMode, language, setLanguage }}>
      {children}
    </AppSettingsContext.Provider>
  )
}

export function useAppSettings() {
  const ctx = useContext(AppSettingsContext)
  if (!ctx) throw new Error('useAppSettings must be used within AppSettingsProvider')
  return ctx
}
