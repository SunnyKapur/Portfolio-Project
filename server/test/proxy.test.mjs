import assert from 'node:assert/strict'
import { createHmac, randomBytes } from 'node:crypto'
import { once } from 'node:events'
import { test } from 'node:test'

const secret = randomBytes(32).toString('hex')
Object.assign(process.env, {
  CONTACT_PROXY_SECRET: secret,
  CLIENT_ORIGIN: 'https://portfolio.example',
  MONGODB_URI: 'mongodb://127.0.0.1:27017/test',
  RESEND_API_KEY: 'test-only',
  CONTACT_FROM_EMAIL: 'from@example.com',
  CONTACT_TO_EMAIL: 'to@example.com',
})

const { app } = await import('../dist/app.js')
const proof = (ip, timestamp = Date.now()) => {
  const payload = `${timestamp}|${ip}`
  return payload + '|' + createHmac('sha256', secret).update(payload).digest('hex')
}

test('only verified visitors get a quota, independent of the shared proxy connection', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const api = 'http://127.0.0.1:' + server.address().port + '/api/'
  const attempt = (visitor, forwarded = '192.0.2.100') => fetch(api + 'contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Forwarded-For': forwarded,
      ...(visitor ? { 'x-portfolio-visitor': visitor } : {}),
    },
    // Intentionally incomplete. Never saves a message or sends an email.
    body: '{}',
  })
  assert.equal((await fetch(api + 'health')).status, 200)
  const a = '192.0.2.1'
  const b = '192.0.2.2'
  for (const invalid of [
    undefined, 'invalid', proof('invalid'), proof(a).replace(a, b),
    proof(a, Date.now() - 180_000), proof(a, Date.now() + 180_000),
  ]) {
    assert.equal((await attempt(invalid)).status, 403)
  }
  for (let i = 0; i < 5; i++) {
    const response = await attempt(proof(a), '198.51.100.' + (i + 1))
    assert.equal(response.status, 400)
    assert.equal(response.headers.get('ratelimit-remaining'), String(4 - i))
  }
  assert.equal((await attempt(proof(a))).status, 429)
  const other = await attempt(proof(b))
  assert.equal(other.status, 400)
  assert.equal(other.headers.get('ratelimit-remaining'), '4')
  const first = await attempt(proof('2001:db8::1'))
  const second = await attempt(proof('2001:db8::2'))
  assert.equal(first.headers.get('ratelimit-remaining'), '4')
  assert.equal(second.headers.get('ratelimit-remaining'), '3')
})
