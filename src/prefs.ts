import { useEffect, useState } from 'react'
import type { Lang } from './content'

const save = (key: string, value: string) => {
  try { localStorage.setItem(key, value) } catch { /* private mode: the choice lasts for this visit */ }
}

// index.html already set both on <html> before the first paint.
export function useLang() {
  const [lang, setLang] = useState<Lang>(() => (document.documentElement.lang.startsWith('pt') ? 'pt' : 'en'))
  useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en' }, [lang])
  return [lang, (next: Lang) => { save('lang', next); setLang(next) }] as const
}

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    save('theme', next)
    setTheme(next)
  }
  return [theme, toggle] as const
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
