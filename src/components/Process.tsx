import type { CSSProperties } from 'react'
import type { Content } from '../content'
import { Title, useSeen, Window } from './Code'

export function Process({ t }: { t: Content['process'] }) {
  const [ref, seen] = useSeen<HTMLOListElement>()
  return (
    <section id="process" className="border-y border-line bg-panel">
      <div className="wrap py-20 md:py-24">
        <Title>{t.title}</Title>
        <ol ref={ref} data-play={seen} className="steps relative mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-7">
          <span aria-hidden="true" className="track absolute inset-x-0 top-[1.4rem] hidden h-0.5 origin-left bg-brand lg:block" />
          {t.steps.map((s, i) => (
            <li key={s.name} className="relative flex flex-col">
              <span aria-hidden="true" className="grid size-[2.900rem] place-items-center rounded-xl bg-brand font-mono text-lg font-bold text-white">{['?', '{}', '✓'][i]}</span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight">{s.name}</h3>
              <p className="mt-2 text-soft lg:min-h-[5.200rem]">{s.text}</p>
              <Window file={s.file} className="mt-5 grow">
                <div className="p-4 font-mono text-[0.88rem] leading-7">
                  {s.lines.map(([mark, text], n) => (
                    <p key={n} className="row flex gap-2.5" style={{ '--i': i * 4 + n } as CSSProperties}>
                      <span className="shrink-0 whitespace-pre font-semibold text-blue">{mark}</span><span className={mark === '//' ? 'text-soft' : ''}>{text}</span>
                    </p>
                  ))}
                </div>
              </Window>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
