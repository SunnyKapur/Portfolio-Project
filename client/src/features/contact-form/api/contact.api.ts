import { httpClient } from '@/shared/api/httpClient'
import type { ContactFormValues } from '../lib/contact.types'

export async function postContact(values: ContactFormValues): Promise<string> {
  const { data } = await httpClient.post<{ message: string }>('/contact', values)
  return data.message
}
