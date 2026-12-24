import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Content, Project } from '../content'
import { reducedMotion } from '../prefs'
import { Title } from './Code'
import { Arrow, Pause, Play } from './Icons'
import { Chat, Clip } from './Media'

const TIME = 11000

// One project at a time. Wide screens: list on the left, project on the right, moving on by itself.
// Small screens: each project opens under its own button and nothing moves without a tap.
export function Work({ t }: { t: Content }) {
  const projects = t.work.skills.flatMap((s) => s.projects.map((p) => ({ ...p, skill: s.name, line: s.line })))
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(() => !reducedMotion())
  const [hold, setHold] = useState(false) // mouse or keyboard inside: someone is reading
  const [visible, setVisible] = useState(false)
  const [wide, setWide] = useState(() => matchMedia('(min-width: 64rem)').matches)
  const box = useRef<HTMLDivElement>(null)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const running = playing && visible && wide && !hold

  useEffect(() => {
    const media = matchMedia('(min-width: 64rem)')
    const change = () => setWide(media.matches)
    media.addEventListener('change', change)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(box.current!)
    return () => { media.removeEventListener('change', change); io.disconnect() }
  }, [])

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setCurrent((c) => (c + 1) % projects.length), TIME)
    return () => clearTimeout(id)
  }, [running, current, projects.length])

  const choose = (i: number) => {
    setPlaying(false)
    setCurrent(i)
    // On small screens the project above closes, so keep the tapped button in view
    if (!wide) requestAnimationFrame(() => {
      const button = buttons.current[i]
      if (button && button.getBoundingClientRect().top < 72) button.scrollIntoView({ block: 'start' })
    })
  }

  const media = (p: Project, active: boolean) => {
    if (p.id === 'whatsapp-ai' || p.id === 'whatsapp-menu') return <Chat title={t.chatHeader} lines={t.chats[p.id]} active={active} />
    return p.id === 'leads'
      ? <Clip name="lead-capture" label={p.media} width={1100} height={540} active={active} />
      : <Clip name="trend-radar" label={p.media} width={960} height={504} active={active} />
  }

  return (
    <section id="work" className="wrap py-20 lg:py-14">
      <div className="flex items-end justify-between gap-6">
        <div>
          <Title>{t.work.title}</Title>
          <p className="mt-3 text-lg text-soft">{t.work.intro}</p>
        </div>
        <button type="button" onClick={() => setPlaying(!playing)} className="btn hidden shrink-0 border border-line hover:bg-panel lg:inline-flex">
          {playing ? <Pause /> : <Play />}{playing ? t.work.pause : t.work.play}
        </button>
      </div>

      <div
        ref={box}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}
        onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)} onBlur={() => setHold(false)}
        className="mt-8 grid gap-3 lg:grid-cols-[19rem_minmax(0,1fr)] lg:grid-rows-[repeat(4,auto)_1fr] lg:gap-x-6"
      >
        {projects.map((p, i) => {
          const active = i === current
          const chat = p.id.startsWith('whatsapp')
          return [
            <button
              key={`${p.id}-button`} ref={(el) => { buttons.current[i] = el }} type="button" id={`${p.id}-button`}
              aria-expanded={active} aria-controls={p.id} onClick={() => choose(i)}
              className={`relative scroll-mt-20 overflow-hidden rounded-2xl p-5 text-left transition-colors lg:col-start-1 ${active ? 'bg-brand text-white' : 'bg-panel hover:bg-line/60'}`}
            >
              <span className={`block text-[0.95rem] font-semibold ${active ? 'text-white/90' : 'text-blue'}`}>{p.skill}</span>
              <span className="mt-0.5 block text-lg font-bold leading-snug">{p.name}</span>
              {active && running && <span aria-hidden="true" className="timer absolute inset-x-0 bottom-0 h-1 bg-black" style={{ '--time': `${TIME}ms` } as CSSProperties} />}
            </button>,
            <div
              key={p.id} id={p.id} role="region" aria-labelledby={`${p.id}-button`} inert={!active}
              className={`rounded-3xl bg-panel p-5 transition-opacity duration-300 sm:p-8 lg:p-7 lg:col-start-2 lg:row-span-5 lg:row-start-1 ${active ? 'mb-4 lg:mb-0' : 'hidden opacity-0 lg:invisible lg:block'}`}
            >
              <div className={`grid gap-8 lg:gap-6 ${chat ? 'lg:grid-cols-2 lg:items-center' : ''} lg:h-full lg:content-center`}>
                <div className={chat ? '' : 'lg:order-2 lg:grid lg:grid-cols-2 lg:gap-x-8'}>
                  <p className="text-xl font-bold leading-snug tracking-tight lg:col-span-2">{p.line}</p>
                  <div className="mt-4"><h3 className="font-semibold">{t.work.problem}</h3><p className="mt-1 text-soft">{p.problem}</p></div>
                  <div className="mt-4"><h3 className="font-semibold">{t.work.does}</h3><p className="mt-1 text-soft">{p.does}</p></div>
                  <ul className="mt-5 flex flex-wrap content-start gap-2 font-mono text-[0.82rem]">
                    {p.tools.map((tool) => <li key={tool} className="rounded-md border border-line bg-page px-2 py-1">{tool}</li>)}
                  </ul>
                  <div className="mt-5"><a href={p.repo} target="_blank" rel="noopener" aria-label={`${t.work.code}: ${p.name}`} className="btn btn-blue">{t.work.code}<Arrow /></a></div>
                </div>
                <figure className={`min-w-0 ${chat ? '' : 'lg:mx-auto lg:w-full lg:max-w-[36rem]'}`}>
                  {media(p, active)}
                  <figcaption className="mt-3 text-center text-sm text-soft">{p.media}</figcaption>
                </figure>
              </div>
            </div>,
          ]
        })}
      </div>
    </section>
  )
}
