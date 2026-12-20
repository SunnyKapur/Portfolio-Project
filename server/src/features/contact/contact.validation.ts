import { z } from 'zod'

export const contactSchema = z.strictObject({
  // The name also appears in the notification subject.
  name: z.string().trim().min(2, 'Name is too short').max(100)
    .regex(/^[^\p{Cc}\p{Zl}\p{Zp}]+$/u, 'Enter a single-line name'),
  email: z.string().trim().max(254).pipe(z.email('Enter a valid email address')),
  message: z.string().trim().min(10, 'Message is too short').max(2000)
    .refine(value => !value.includes('\0'), 'Invalid message'),
})

export type ContactInput = z.infer<typeof contactSchema>
