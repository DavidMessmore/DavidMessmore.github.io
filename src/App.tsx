import { GITHUB, LINKEDIN } from './config'
import { content } from './content'
import { useLang, useTheme } from './prefs'
import { Title, Window } from './components/Code'
import { Contact } from './components/Contact'
import { Flow } from './components/Flow'
import { Header } from './components/Header'
import { GitHub, LinkedIn } from './components/Icons'
import { Process } from './components/Process'
import { Work } from './components/Work'
import { GridBackground } from './vendor/grid-background'

const GLYPHS: [string, string, string, string, number][] = [
  // symbol, left, top, size, animation delay
  ['</>', '47%', '9%', '3.2rem', 0],
  ['{ }', '40%', '40%', '4rem', -3],
  ['=>', '50%', '66%', '2.8rem', -6],
  ['[ ]', '1%', '91%', '2.4rem', -2],
  ['&&', '36%', '90%', '2.2rem', -7],
  ['( )', '92%', '88%', '2.6rem', -4],
]

export function App() {
  const [lang, setLang] = useLang()
  const [theme, toggleTheme] = useTheme()
  const t = content[lang]
  return (
    <div id="top">
      <Header t={t} lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
      <main>
        <GridBackground size={44} speed={5} color="color-mix(in srgb, var(--ink) 11%, transparent)" fade={95}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden select-none lg:block">
            {GLYPHS.map(([symbol, left, top, fontSize, delay]) => <span key={symbol} className="glyph" style={{ left, top, fontSize, animationDelay: `${delay}s` }}>{symbol}</span>)}
          </div>
          <div className="wrap relative grid grid-cols-1 items-center gap-12 pb-16 pt-10 md:pb-20 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <div>
              <img src="/media/david.webp" alt={t.hero.photoAlt} width={600} height={600} fetchPriority="high" className="size-60 rounded-3xl border-[3px] border-brand object-cover sm:size-72" />
              <p className="mt-7 font-mono text-[1.02rem] font-semibold leading-snug text-blue md:text-lg"><span aria-hidden="true">&gt; </span>{t.hero.role}</p>
              <h1 className="mt-2 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">David Messmore<span aria-hidden="true" className="cursor" /></h1>
              <p className="mt-4 max-w-[36ch] text-xl leading-snug text-soft md:text-2xl md:leading-snug">{t.hero.line}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={LINKEDIN} target="_blank" rel="noopener" className="btn btn-blue"><LinkedIn />{t.hero.linkedin}</a>
                <a href={GITHUB} target="_blank" rel="noopener" className="btn border border-ink/40 bg-page hover:bg-panel"><GitHub />{t.hero.github}</a>
              </div>
            </div>
            <Flow t={t.flow} />
          </div>
        </GridBackground>

        {/* Editor-like status bar: marks where the hero ends */}
        <a href="#work" className="group relative block bg-brand font-mono font-semibold text-white focus-visible:-outline-offset-4 focus-visible:outline-white">
          <span className="wrap flex min-h-16 items-center justify-between gap-4 md:min-h-20 md:text-xl">
            <span><span aria-hidden="true" className="mr-3">$</span>{t.enter.command}<span aria-hidden="true" className="cursor !bg-white" /></span>
            <span className="flex shrink-0 items-center gap-3 text-sm md:text-base">{t.enter.count}<span aria-hidden="true" className="transition-transform group-hover:translate-y-1">↓</span></span>
          </span>
        </a>

        <Work t={t} />
        <Process t={t.process} />

        <section id="about" className="wrap grid grid-cols-1 items-center gap-10 py-20 md:py-28 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <Title>{t.about.title}</Title>
            {t.about.text.map((p) => <p key={p} className="mt-5 max-w-[58ch] text-lg text-soft">{p}</p>)}
          </div>
          <div>
            <h3 className="text-xl font-bold">{t.about.stackTitle}</h3>
            <Window file="stack.ts" className="mt-4">
              <dl className="space-y-3 p-5 font-mono text-[0.92rem]">
                {t.about.stack.map(([area, tools]) => (
                  <div key={area}><dt className="font-semibold text-blue">{area}</dt><dd>{tools}</dd></div>
                ))}
              </dl>
            </Window>
          </div>
        </section>

        <Contact t={t.contact} />
      </main>
      <footer className="night bg-page text-ink">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-8">
          <p>David Messmore</p>
          <p className="flex gap-6">
            <a href={LINKEDIN} target="_blank" rel="noopener" className="py-2 underline underline-offset-4">LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noopener" className="py-2 underline underline-offset-4">GitHub</a>
          </p>
        </div>
      </footer>
    </div>
  )
}
