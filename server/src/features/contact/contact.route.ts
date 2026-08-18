import { Router } from 'express'
import { postContact } from './contact.controller.js'
import { contactRateLimiter } from '../../middlewares/rateLimiter.js'

export const contactRouter = Router()

contactRouter.post('/', contactRateLimiter, postContact)
