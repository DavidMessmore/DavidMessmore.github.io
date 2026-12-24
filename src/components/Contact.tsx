import { useRef, useState, type FormEvent } from 'react'
import { LINKEDIN, WEB3FORMS_KEY } from '../config'
import type { Content } from '../content'
import { Title } from './Code'
import { LinkedIn } from './Icons'

type Field = 'name' | 'email' | 'message'
const FIELDS: Field[] = ['name', 'email', 'message']

export function Contact({ t }: { t: Content['contact'] }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
  const [invalid, setInvalid] = useState<Field[]>([])
  const busy = useRef(false) // state updates arrive too late to stop a fast double click
  const thanks = useRef<HTMLDialogElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (f: Field) => String(data.get(f) ?? '').trim()
    const wrong = FIELDS.filter((f) => !value(f) || !(form.elements.namedItem(f) as HTMLInputElement).validity.valid)
    setInvalid(wrong)
    if (wrong.length) return (form.elements.namedItem(wrong[0]) as HTMLElement).focus()

    busy.current = true
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio: message from ${value('name')}`,
          name: value('name'), email: value('email'), message: value('message'),
          botcheck: data.get('botcheck') === 'on',
        }),
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message)
      form.reset()
      setStatus('idle')
      thanks.current?.showModal()
    } catch {
      setStatus('failed')
    } finally {
      busy.current = false
    }
  }

  const field = (f: Field) => {
    const wrong = invalid.includes(f)
    const props = {
      id: f, name: f, required: true, 'aria-invalid': wrong, 'aria-describedby': wrong ? `${f}-error` : undefined,
      onChange: () => wrong && setInvalid(invalid.filter((x) => x !== f)),
      className: `mt-1.5 block w-full rounded-lg border bg-page px-3.5 py-3 text-base text-ink ${wrong ? 'border-[#c5221f]' : 'border-soft/60'}`,
    }
    return (
      <div>
        <label htmlFor={f} className="font-semibold">{t[f]}</label>
        {f === 'message'
          ? <textarea {...props} rows={5} maxLength={5000} />
          : <input {...props} type={f === 'email' ? 'email' : 'text'} autoComplete={f} maxLength={200} />}
        {wrong && <p id={`${f}-error`} className="mt-1.5 text-sm font-semibold">{t.errors[f]}</p>}
      </div>
    )
  }

  return (
    <section id="contact" className="night bg-page text-ink">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <Title>{t.title}</Title>
          <p className="mt-5 text-lg text-soft">{t.line}</p>
          <a href={LINKEDIN} target="_blank" rel="noopener" className="btn mt-7 btn-blue min-h-14 px-6 text-lg"><LinkedIn />{t.linkedin}</a>
        </div>
        <form noValidate onSubmit={submit} className="space-y-5 rounded-3xl border border-line bg-panel p-6 sm:p-8">
          <h3 className="text-2xl font-bold tracking-tight">{t.formTitle}</h3>
          {field('name')}
          {field('email')}
          {field('message')}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" aria-disabled={status === 'sending'} className="btn btn-blue w-full aria-disabled:cursor-wait aria-disabled:opacity-60">
            {status === 'sending' ? t.sending : t.send}
          </button>
          <p role="alert">{status === 'failed' && <>{t.failed} <a href={LINKEDIN} target="_blank" rel="noopener" className="font-semibold text-blue underline underline-offset-4">{t.failedLink}</a>.</>}</p>
        </form>
      </div>
      <dialog ref={thanks} aria-labelledby="thanks-title" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-3xl border border-line bg-page text-ink">
        <div className="p-7">
          <h3 id="thanks-title" className="text-2xl font-bold tracking-tight">{t.thanksTitle}</h3>
          <p className="mt-2 text-soft">{t.thanksText}</p>
          <button type="button" onClick={() => thanks.current?.close()} className="btn btn-blue mt-6 w-full">{t.close}</button>
        </div>
      </dialog>
    </section>
  )
}
