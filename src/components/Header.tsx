import type { Content, Lang } from '../content'
import { Moon, Sun } from './Icons'

type Props = { t: Content; lang: Lang; setLang: (l: Lang) => void; theme: string; toggleTheme: () => void }

export function Header({ t, lang, setLang, theme, toggleTheme }: Props) {
  const links = [['#work', t.nav.work], ['#process', t.nav.process], ['#about', t.nav.about], ['#contact', t.nav.contact]]
  const themeLabel = theme === 'dark' ? t.theme.toLight : t.theme.toDark
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page">
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-brand focus:px-3 focus:py-2 focus:text-white">{t.nav.skip}</a>
      <div className="wrap flex h-16 items-center gap-6">
        <a href="#top" className="mr-auto whitespace-nowrap font-bold tracking-tight"><span aria-hidden="true" className="mr-2 font-mono text-blue">&lt;/&gt;</span>David Messmore</a>
        <nav className="hidden gap-6 text-[0.95rem] md:flex">
          {links.map(([href, label]) => <a key={href} href={href} className="underline-offset-4 hover:underline">{label}</a>)}
        </nav>
        <div className="flex items-center gap-1">
          <button type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel} className="grid size-11 place-items-center rounded-lg hover:bg-panel">
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <div role="group" aria-label={t.langLabel} className="flex items-center font-mono text-sm">
            {(['en', 'pt'] as const).map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="px-0.5 opacity-60">|</span>}
                <button
                  type="button" lang={l} aria-pressed={lang === l} aria-label={l === 'en' ? 'English' : 'Português'} onClick={() => setLang(l)}
                  className={`grid h-11 min-w-11 place-items-center rounded-lg ${lang === l ? 'font-bold underline decoration-brand decoration-[3px] underline-offset-[6px]' : 'text-soft hover:text-ink'}`}
                >{l.toUpperCase()}</button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
