'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { en } from './en'
import { es } from './es'
import { ptBR } from './pt-BR'
import {
  DEFAULT_LOCALE,
  isLocale,
  type Dictionary,
  type Locale,
} from './types'

const dictionaries: Record<Locale, Dictionary> = {
  es,
  en,
  'pt-BR': ptBR,
}

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function applyLocale(locale: Locale) {
  document.documentElement.lang = locale
  localStorage.setItem('locale', locale)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)

  useEffect(() => {
    const stored = localStorage.getItem('locale')
    if (isLocale(stored)) {
      setLocaleState(stored)
      document.documentElement.lang = stored
    }
  }, [])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    applyLocale(next)
  }, [])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
    }),
    [locale, setLocale],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useI18n must be used within LanguageProvider')
  }
  return ctx
}
