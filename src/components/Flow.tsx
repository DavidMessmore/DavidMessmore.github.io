import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Content } from '../content'
import { reducedMotion } from '../prefs'
import { Window } from './Code'
import { Pause, Play } from './Icons'

const LAST = 5 // 1 message, 2 AI, 3 code, 4 person, 5 accepted
const HOLD = [0, 2200, 1700, 1700, 1300, 3200]

export function Flow({ t }: { t: Content['flow'] }) {
  const [still] = useState(reducedMotion)
  const [step, setStep] = useState(still ? LAST : 1)
  const [playing, setPlaying] = useState(!still)
  const [visible, setVisible] = useState(true)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(box.current!)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const id = setTimeout(() => setStep((s) => (s === LAST ? 1 : s + 1)), HOLD[step])
    return () => clearTimeout(id)
  }, [step, playing, visible])

  const node = (n: number, symbol: string, label: string, body: ReactNode) => (
    <div className="node rounded-xl bg-[#151518] p-3.5" data-on={step >= n} data-now={step === n || (n === 4 && step === LAST)}>
      <p className="mb-1.5 flex items-center gap-2 font-semibold leading-tight text-blue"><span aria-hidden="true" className="min-w-7 rounded bg-brand px-1.5 py-0.5 text-center font-mono text-xs text-white">{symbol}</span>{label}</p>
      {body}
    </div>
  )
  const wire = (n: number) => <div className="wire" data-on={step >= n} aria-hidden="true"><i /></div>
  const rows = (list: [string, string][]) => list.map(([a, b]) => (
    <div key={a} className="flex justify-between gap-4"><dt className="text-soft">{a}</dt><dd>{b}</dd></div>
  ))

  return (
    <div ref={box} className="w-full">
      <Window file={t.title} action={(
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t.pause : t.play} title={playing ? t.pause : t.play} className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-line">
          {playing ? <Pause /> : <Play />}
        </button>
      )}>
      <div className="p-4 sm:p-5">
      {node(1, '“”', t.message.label, <p className="leading-snug">“{t.message.text}”</p>)}
      {wire(2)}
      {node(2, '{}', t.ai.label, <dl className="font-mono text-sm leading-6">{rows(t.ai.rows)}</dl>)}
      {wire(3)}
      {node(3, 'fx', t.code.label, (
        <dl className="font-mono text-sm leading-6">
          {rows(t.code.rows)}
          <div className="mt-1 flex justify-between gap-4 border-t border-line pt-1 font-bold"><dt>{t.code.total[0]}</dt><dd>{t.code.total[1]}</dd></div>
        </dl>
      ))}
      {wire(4)}
      {node(4, '?', t.person.label, (
        <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
          <span>{t.person.text}</span>
          <span className="flex gap-1.5 text-sm font-semibold">
            <span className={`rounded-md px-2.5 py-1 ${step === LAST ? 'bg-brand text-white' : 'bg-line'}`}>{step === LAST ? t.person.accepted : t.person.accept}</span>
            {step !== LAST && <span className="rounded-md border border-line px-2.5 py-1">{t.person.decline}</span>}
          </span>
        </div>
      ))}
      </div>
      </Window>
    </div>
  )
}
