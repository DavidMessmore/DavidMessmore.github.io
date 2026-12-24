import { useEffect, useRef, useState, type ReactNode } from 'react'

// Editor-like window. Always black, in both themes.
export function Window({ file, action, children, className = '' }: { file: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`night overflow-hidden rounded-2xl border border-line bg-[#0a0a0b] text-ink ${className}`}>
      <div className="flex min-h-11 items-center gap-1.5 border-b border-line bg-panel pl-4 pr-1">
        <span aria-hidden="true" className="flex gap-1.5"><i className="size-2.5 rounded-full bg-[#46464d]" /><i className="size-2.5 rounded-full bg-[#46464d]" /><i className="size-2.5 rounded-full bg-brand" /></span>
        <p className="ml-2 mr-auto truncate font-mono text-[0.82rem] text-soft">{file}</p>
        {action}
      </div>
      {children}
    </div>
  )
}

export function Title({ children }: { children: string }) {
  return (
    <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
      <span aria-hidden="true" className="mr-3 font-mono font-medium text-blue">&gt;</span>{children}
    </h2>
  )
}

export function useSeen<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}
