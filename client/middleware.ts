import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'
import { ipAddress, next } from '@vercel/functions'

export const config = { matcher: '/api/contact', runtime: 'nodejs' }

// Routing Middleware runs before the existing external rewrite. Only the
// dedicated proof travels to Render, never the shared environment secret.
export default function middleware(request: Request) {
  const secret = process.env.CONTACT_PROXY_SECRET
  if (!secret) return next()
  const ip = ipAddress(request)
  if (secret.length < 32 || !ip || !isIP(ip)) {
    return new Response('Contact service unavailable.', { status: 503 })
  }

  const payload = `${Date.now()}|${ip}`
  const signature = createHmac('sha256', secret).update(payload).digest('hex')
  const headers = new Headers(request.headers)
  headers.set('x-portfolio-visitor', `${payload}|${signature}`)
  return next({ request: { headers } })
}
