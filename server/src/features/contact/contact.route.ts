import { json, Router } from 'express'
import { postContact } from './contact.controller.js'
import { contactRateLimiter, identifyVisitor } from '../../middlewares/rateLimiter.js'

export const contactRouter = Router()
contactRouter.use('/', identifyVisitor)

contactRouter.post(
  '/',
  contactRateLimiter,
  (req, res, next) => {
    if (!req.is('application/json')) {
      res.status(415).json({ message: 'Expected a JSON request.' })
      return
    }
    next()
  },
  json({ limit: '10kb', inflate: false }),
  postContact,
)

contactRouter.all('/', (_req, res) => {
  res.set('Allow', 'POST, OPTIONS').status(405).json({ message: 'Method not allowed.' })
})
