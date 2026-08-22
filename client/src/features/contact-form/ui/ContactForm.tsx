import { useEffect, useState, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/store/hooks'
import { submitContact, resetContactForm } from '../model/contactSlice'
import type { ContactFormValues } from '../lib/contact.types'

const initialValues: ContactFormValues = { name: '', email: '', message: '' }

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
    <form onSubmit={handleSubmit} noValidate className="flex max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm text-text-muted">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={values.name}
          onChange={handleChange('name')}
          required
          className="rounded-lg border border-border bg-transparent px-4 py-3 text-text transition-colors focus:border-accent"
        />
        {fieldError('name') && <p className="text-sm text-red-400">{fieldError('name')}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm text-text-muted">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={values.email}
          onChange={handleChange('email')}
          required
          className="rounded-lg border border-border bg-transparent px-4 py-3 text-text transition-colors focus:border-accent"
        />
        {fieldError('email') && <p className="text-sm text-red-400">{fieldError('email')}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm text-text-muted">
          Message
        </label>
        <textarea
          id="message"
          value={values.message}
          onChange={handleChange('message')}
          required
          rows={5}
          className="resize-none rounded-lg border border-border bg-transparent px-4 py-3 text-text transition-colors focus:border-accent"
        />
        {fieldError('message') && <p className="text-sm text-red-400">{fieldError('message')}</p>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex w-fit items-center justify-center rounded-full bg-accent-deep px-8 py-3.5 text-sm font-medium text-white shadow-[0_0_22px_2px_rgba(91,33,182,0.4)] transition-[background-color,box-shadow] hover:bg-accent-deep-hover hover:shadow-[0_0_36px_6px_rgba(91,33,182,0.65)] disabled:opacity-60"
      >
        {isLoading ? 'Sending…' : 'Send message'}
      </button>

      {status === 'success' && <p className="text-sm text-emerald-400">{message}</p>}
      {status === 'error' && !fieldErrors && <p className="text-sm text-red-400">{message}</p>}
    </form>
  )
}
