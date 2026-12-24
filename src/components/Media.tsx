import { useEffect, useRef, type CSSProperties } from 'react'
import type { ChatLine } from '../content'
import { reducedMotion } from '../prefs'
import { useSeen } from './Code'

const bold = (text: string) => text.split(/(\*[^*\n]+\*)/).map((s, i) => (/^\*.+\*$/.test(s) ? <strong key={i}>{s.slice(1, -1)}</strong> : s))

export function Chat({ title, lines, active }: { title: string; lines: ChatLine[]; active: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>()
  return (
    <div ref={ref} data-play={seen && active} className="chat mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-line bg-page">
      <p className="border-b border-line px-4 py-3 font-semibold">{title}</p>
      <div className="flex flex-col gap-2.5 p-4 text-[0.97rem] leading-snug">
        {lines.map((l, i) => (
          <div key={i} style={{ '--i': i } as CSSProperties} className={`bubble max-w-[86%] ${l.from === 'customer' ? 'self-end' : 'self-start'}`}>
            <p className={`whitespace-pre-line rounded-xl px-3.5 py-2.5 ${l.from === 'customer' ? 'rounded-br-sm bg-brand text-white' : 'rounded-bl-sm bg-panel'}`}>{bold(l.text)}</p>
            {l.options && <p className="mt-1.5 flex flex-wrap gap-1.5 text-sm font-semibold text-blue">{l.options.map((o) => <span key={o} className="rounded-lg border border-line px-3 py-1.5">{o}</span>)}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Clip({ name, label, width, height, active }: { name: string; label: string; width: number; height: number; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current!
    if (!active) return video.pause()
    if (reducedMotion()) return
    // Downloads and plays only when it reaches the screen
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) video.play().catch(() => {}); else video.pause() }, { threshold: 0.4 })
    io.observe(video)
    return () => io.disconnect()
  }, [active])
  return (
    <video ref={ref} controls muted loop playsInline preload="none" poster={`/media/${name}.webp`} width={width} height={height} aria-label={label} className="h-auto w-full rounded-2xl border border-line bg-panel">
      <source src={`/media/${name}.mp4`} type="video/mp4" />
    </video>
  )
}
