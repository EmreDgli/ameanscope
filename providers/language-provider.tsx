"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { type Language, t, type TranslationKey } from '@/lib/i18n'

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
  text: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('tr')

  const toggleLang = useCallback(() => {
    setLang(prev => prev === 'tr' ? 'en' : 'tr')
  }, [])

  const text = useCallback((key: TranslationKey): string => {
    return t[lang][key] || key
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, text }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
