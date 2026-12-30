import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test } from 'node:test'

const origin = 'https://portfolio.example'
Object.assign(process.env, {
  CONTACT_PROXY_SECRET: '',
  CLIENT_ORIGIN: origin + '/',
  MONGODB_URI: 'mongodb://127.0.0.1:27017/test',
  RESEND_API_KEY: 'test-only',
  CONTACT_FROM_EMAIL: 'from@example.com',
  CONTACT_TO_EMAIL: 'to@example.com',
})

const { app } = await import('../dist/app.js')
const { ContactMessage } = await import('../dist/features/contact/contact.model.js')
const { contactSchema } = await import('../dist/features/contact/contact.validation.js')
const { resend } = await import('../dist/config/resend.js')
const { submitContactMessage } = await import('../dist/features/contact/contact.service.js')
const input = { name: 'Test User', email: 'test@example.com', message: 'A test message.\nSecond line.' }

test('contact schema allows multiline messages but limits fields and subject text', () => {
  assert.deepEqual(contactSchema.parse(input), input)
  for (const changes of [
    { name: 'First\nSecond' }, { email: 'a'.repeat(250) + '@example.com' },
    { message: 'a'.repeat(2001) }, { message: 'Invalid\0text' },
    { email: 'invalid' }, { extra: true }, { name: ['Test'] },
  ]) {
    assert.equal(contactSchema.safeParse({ ...input, ...changes }).success, false)
  }
})

test('Resend serializes reply-to and reports delivery failures after saving', async t => {
  const events = []
  t.mock.method(ContactMessage, 'create', async () => { events.push('save') })
  const request = t.mock.method(globalThis, 'fetch', async () => {
    events.push('notify')
    return Response.json({ name: 'application_error', message: 'Unavailable' }, { status: 503 })
  })
  await assert.rejects(submitContactMessage(input), { statusCode: 502 })
  assert.deepEqual(events, ['save', 'notify'])
  const [, options] = request.mock.calls[0].arguments
  const body = JSON.parse(options.body)
  assert.equal(body.reply_to, input.email)
  assert.equal(body.from, 'from@example.com')
  assert.deepEqual([body.to].flat(), ['to@example.com'])
  assert.ok(body.text.includes(input.message))
})

test('local API enforces origin, payload and rate limits before external work', async t => {
  const events = []
  t.mock.method(ContactMessage, 'create', async () => { events.push('save') })
  t.mock.method(resend.emails, 'send', async () => {
    events.push('notify')
    return { error: null }
  })
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const api = 'http://127.0.0.1:' + server.address().port + '/api/'
  const url = api + 'contact'
  const post = (body, headers = {}) => fetch(url, {
    method: 'POST', body,
    headers: { Origin: origin, 'Content-Type': 'application/json', ...headers },
  })
  const valid = JSON.stringify(input)
  const health = await fetch(api + 'health')
  assert.deepEqual(await health.json(), { status: 'ok' })
  assert.equal(health.headers.get('x-powered-by'), null)
  assert.equal((await fetch(url)).status, 405)
  const blocked = await post(valid, { Origin: 'https://other.example' })
  assert.equal(blocked.status, 403)
  assert.equal(blocked.headers.get('access-control-allow-origin'), null)
  assert.equal((await post(valid, { 'Content-Type': 'text/plain' })).status, 415)
  assert.equal((await post(valid, { 'Content-Encoding': 'gzip' })).status, 415)
  assert.equal((await post('x'.repeat(11 * 1024))).status, 413)
  const malformed = await post('{"private":')
  assert.equal(malformed.status, 400)
  assert.deepEqual(await malformed.json(), { message: 'Invalid request body.' })
  assert.deepEqual(events, [])
  const accepted = await post(valid)
  assert.equal(accepted.status, 200)
  assert.equal(accepted.headers.get('cache-control'), 'no-store')
  assert.equal(accepted.headers.get('access-control-allow-origin'), origin)
  const limited = await post(valid)
  assert.equal(limited.status, 429)
  assert.ok(limited.headers.has('retry-after'))
  assert.deepEqual(events, ['save', 'notify'])
})
