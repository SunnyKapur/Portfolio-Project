import { createHmac, timingSafeEqual } from 'node:crypto'
import { isIP } from 'node:net'
import type { RequestHandler } from 'express'
import { ipKeyGenerator, rateLimit } from 'express-rate-limit'
import { env } from '../config/env.js'

function verifiedVisitor(header: string, secret: string) {
  const parts = header.split('|')
  if (parts.length !== 3) return
  const [timestamp, ip, signature] = parts
  if (!/^\d{13}$/.test(timestamp) || Math.abs(Date.now() - Number(timestamp)) > 120_000) return
  if (!isIP(ip) || ip.includes('%') || !/^[a-f0-9]{64}$/.test(signature)) return
  const expected = createHmac('sha256', secret).update(`${timestamp}|${ip}`).digest()
  if (timingSafeEqual(expected, Buffer.from(signature, 'hex'))) return ip
}

// Keep Express proxy trust disabled. Render can also be reached directly.
export const identifyVisitor: RequestHandler = (req, res, next) => {
  const secret = env.contactProxySecret
  const ip = secret
    ? verifiedVisitor(req.get('x-portfolio-visitor') ?? '', secret)
    : req.socket.remoteAddress
  if (!ip) {
    res.status(403).json({ message: 'Contact request could not be verified.' })
    return
  }
  res.locals.contactKey = ipKeyGenerator(ip)
  next()
}

export const contactRateLimiter = rateLimit({
  keyGenerator: (_req, res) => res.locals.contactKey,
  windowMs: 10 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages sent. Please try again later.' },
})
