import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import { contactRouter } from './features/contact/contact.route.js'
import { errorHandler } from './middlewares/errorHandler.js'

export const app = express()

app.disable('x-powered-by')
app.set('query parser', false)
app.use(helmet())
app.use('/api/contact', (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  const origin = req.get('Origin')
  if (origin !== undefined && origin !== env.clientOrigin) {
    res.status(403).json({ message: 'Origin not allowed.' })
    return
  }
  next()
})
app.use(
  cors({
    origin: env.clientOrigin,
    methods: ['GET', 'HEAD', 'POST'],
    allowedHeaders: ['Content-Type'],
  }),
)

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' })
})

app.use('/api/contact', contactRouter)

app.use((_req, res) => {
  res.status(404).json({ message: 'Not found.' })
})
app.use(errorHandler)
