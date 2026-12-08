import type { ContactFormValues } from '../lib/contact.types'

interface ContactResponseBody {
  message?: string
  errors?: Record<string, string[]>
}

export async function postContact(values: ContactFormValues) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })

  // A proxy or an unavailable API can return an HTML or empty error response.
  const data: ContactResponseBody | null = await response.json().catch(() => null)
  return { ok: response.ok, data }
}
