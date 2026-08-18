import type { NextFunction, Request, Response } from 'express'
import { contactSchema } from './contact.validation.js'
import { sendContactEmail } from './contact.service.js'

export async function postContact(req: Request, res: Response, next: NextFunction) {
  try {
    const input = contactSchema.parse(req.body)
    await sendContactEmail(input)
    res.status(200).json({ message: 'Message sent successfully.' })
  } catch (err) {
    next(err)
  }
}
