import { useEffect, useRef, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/store/hooks'
import { useHydrated } from '@/shared/lib/hooks/useHydrated'
import { submitContact, resetContactForm } from '../model/contactSlice'
import type { ContactFormValues } from '../lib/contact.types'

const inputClassName = 'w-full rounded-xl border border-border bg-bg px-4 py-3 text-base text-text outline-offset-2 placeholder:text-text-muted/75 focus:border-accent aria-invalid:border-red-600'

export function ContactForm() {
  const hydrated = useHydrated()
  const dispatch = useAppDispatch()
  const { status, message, fieldErrors } = useAppSelector((state) => state.contact)
  const submitting = useRef(false)

  const isLoading = status === 'loading'

  useEffect(() => {
    return () => {
      dispatch(resetContactForm())
    }
  }, [dispatch])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return

    const form = event.currentTarget
    const fields = new FormData(form)
    const values: ContactFormValues = {
      name: String(fields.get('name') ?? ''),
      email: String(fields.get('email') ?? ''),
      message: String(fields.get('message') ?? ''),
    }
    submitting.current = true
    try {
      const result = await dispatch(submitContact(values))
      if (submitContact.fulfilled.match(result) && form.isConnected) form.reset()
    } finally {
      submitting.current = false
    }
  }

  const fieldError = (field: keyof ContactFormValues) => fieldErrors?.[field]?.[0]

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={isLoading} className="grid gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium text-text">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(fieldError('name'))}
          aria-describedby={fieldError('name') ? 'contact-name-error' : undefined}
          className={inputClassName}
        />
        {fieldError('name') && <p id="contact-name-error" className="text-sm text-red-700">{fieldError('name')}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-text">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(fieldError('email'))}
          aria-describedby={fieldError('email') ? 'contact-email-error' : undefined}
          className={inputClassName}
        />
        {fieldError('email') && <p id="contact-email-error" className="text-sm text-red-700">{fieldError('email')}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-text">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          aria-invalid={Boolean(fieldError('message'))}
          aria-describedby={fieldError('message') ? 'contact-message-error' : undefined}
          className={`${inputClassName} resize-y`}
        />
        {fieldError('message') && <p id="contact-message-error" className="text-sm text-red-700">{fieldError('message')}</p>}
      </div>

      <button
        type="submit"
        disabled={!hydrated || isLoading}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent-deep px-8 text-sm font-medium text-white transition-colors hover:bg-accent-deep-hover disabled:opacity-60 sm:w-fit"
      >
        {isLoading ? 'Sending…' : 'Send message'}
      </button>

      <div role="status" className="empty:absolute">
        {status === 'success' && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
        {status === 'error' && <p className={fieldErrors ? 'sr-only' : 'rounded-xl bg-red-50 p-3 text-sm text-red-800'}>{message}</p>}
      </div>
    </form>
  )
}
