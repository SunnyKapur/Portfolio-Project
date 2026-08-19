import { resend } from '../../config/resend.js'
import { env } from '../../config/env.js'
import { AppError } from '../../middlewares/errorHandler.js'
import { ContactMessage } from './contact.model.js'
import type { ContactInput } from './contact.validation.js'

export async function submitContactMessage(input: ContactInput) {
  // Persisted first so the inquiry survives even if email delivery fails.
  await ContactMessage.create(input)

  const { error } = await resend.emails.send({
    from: env.contactFromEmail,
    to: env.contactToEmail,
    replyTo: input.email,
    subject: `New portfolio message from ${input.name}`,
    text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
  })

  if (error) {
    throw new AppError(502, 'Message saved, but failed to send the email notification.')
  }
}
