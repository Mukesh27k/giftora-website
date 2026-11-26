'use client'

import { useSearchParams } from 'next/navigation'
import { useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: Fields): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email, e.g. name@example.com.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  return e
}

const fieldClass =
  'peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-burgundy focus:ring-0'

export function ContactForm() {
  const params = useSearchParams()
  const [values, setValues] = useState<Fields>({ name: '', email: '', subject: params.get('subject') ?? '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submittedName, setSubmittedName] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [key]: e.target.value }
    setValues(next)
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validate(next)[key] }))
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setSubmittedName(values.name.trim().split(' ')[0])
  }

  if (submittedName) {
    return (
      <div role="status" className="flex flex-col items-start border border-gold/60 bg-beige p-8 md:p-12">
        <CheckCircle2 className="size-8 text-burgundy" strokeWidth={1.25} aria-hidden />
        <h2 className="mt-6 font-serif text-4xl text-ink">Thank you, {submittedName}.</h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/75">
          Your message passed all checks. This showcase site has no messaging server, so nothing was sent. To reach our
          concierge, write to{' '}
          <a href="mailto:pooja005@gmail.com" className="text-burgundy underline underline-offset-4">
            pooja005@gmail.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedName(null)
            setValues({ name: '', email: '', subject: '', message: '' })
          }}
          className="mt-8 min-h-12 border border-ink/25 px-8 text-[0.7rem] font-medium uppercase tracking-[0.28em] hover:border-burgundy hover:text-burgundy"
        >
          Write another message
        </button>
      </div>
    )
  }

  const field = (key: keyof Fields, label: string, input: React.ReactNode) => (
    <div className="relative">
      <label htmlFor={key} className="eyebrow block text-ink/60">
        {label}
      </label>
      {input}
      <p id={`${key}-error`} className={cn('mt-2 min-h-5 text-xs text-destructive', !errors[key] && 'invisible')}>
        {errors[key] ?? ' '}
      </p>
    </div>
  )

  const aria = (key: keyof Fields) => ({
    'aria-invalid': !!errors[key],
    'aria-describedby': `${key}-error`,
  })

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {field(
          'name',
          'Name',
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={update('name')} placeholder="Your full name" className={cn(fieldClass, errors.name ? 'border-destructive' : 'border-ink/25')} {...aria('name')} />,
        )}
        {field(
          'email',
          'Email',
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={update('email')} placeholder="name@example.com" className={cn(fieldClass, errors.email ? 'border-destructive' : 'border-ink/25')} {...aria('email')} />,
        )}
      </div>
      {field(
        'subject',
        'Subject',
        <input id="subject" name="subject" value={values.subject} onChange={update('subject')} placeholder="An anniversary surprise, a corporate order…" className={cn(fieldClass, errors.subject ? 'border-destructive' : 'border-ink/25')} {...aria('subject')} />,
      )}
      {field(
        'message',
        'Message',
        <textarea id="message" name="message" rows={5} value={values.message} onChange={update('message')} placeholder="Tell us about the person, the moment and your timeline." className={cn(fieldClass, 'resize-y', errors.message ? 'border-destructive' : 'border-ink/25')} {...aria('message')} />,
      )}
      <button
        type="submit"
        className="min-h-12 w-full bg-burgundy px-10 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-ivory transition-colors hover:bg-burgundy-deep sm:w-auto"
      >
        Send Message
      </button>
    </form>
  )
}
