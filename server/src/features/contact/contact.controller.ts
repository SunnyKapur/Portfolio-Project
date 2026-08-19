import type { NextFunction, Request, Response } from 'express'
import { contactSchema } from './contact.validation.js'
import { submitContactMessage } from './contact.service.js'

export async function postContact(req: Request, res: Response, next: NextFunction) {
  try {
    const input = contactSchema.parse(req.body)
    await submitContactMessage(input)
    res.status(200).json({ message: 'Message sent successfully.' })
  } catch (err) {
    next(err)
  }
}
