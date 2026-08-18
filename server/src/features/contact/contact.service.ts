import { resend } from '../../config/resend.js'
import { env } from '../../config/env.js'
import { AppError } from '../../middlewares/errorHandler.js'
import type { ContactInput } from './contact.validation.js'

export async function sendContactEmail(input: ContactInput) {
  const { error } = await resend.emails.send({
    from: env.contactFromEmail,
    to: env.contactToEmail,
    replyTo: input.email,
    subject: `New portfolio message from ${input.name}`,
    text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
  })

  if (error) {
    throw new AppError(502, 'Failed to send message. Please try again later.')
  }
}
