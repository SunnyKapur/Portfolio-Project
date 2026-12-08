import { useEffect, useState, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/store/hooks'
import { submitContact, resetContactForm } from '../model/contactSlice'
import type { ContactFormValues } from '../lib/contact.types'

const initialValues: ContactFormValues = { name: '', email: '', message: '' }
const inputClassName = 'w-full rounded-xl border border-border bg-bg px-4 py-3 text-base text-text outline-offset-2 placeholder:text-text-muted/75 focus:border-accent aria-invalid:border-red-600'

export function ContactForm() {
  const dispatch = useAppDispatch()
  const { status, message, fieldErrors } = useAppSelector((state) => state.contact)
  const [values, setValues] = useState<ContactFormValues>(initialValues)

  const isLoading = status === 'loading'
  const isSuccess = status === 'success'

  useEffect(() => {
    if (isSuccess) setValues(initialValues)
  }, [isSuccess])

  useEffect(() => {
    return () => {
      dispatch(resetContactForm())
    }
  }, [dispatch])

  function handleChange(field: keyof ContactFormValues) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }))
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (isLoading) return
    dispatch(submitContact(values))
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
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange('name')}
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
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange('email')}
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
          value={values.message}
          onChange={handleChange('message')}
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
        disabled={isLoading}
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
