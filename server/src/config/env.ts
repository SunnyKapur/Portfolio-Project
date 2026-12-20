import 'dotenv/config'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

const contactProxySecret = process.env.CONTACT_PROXY_SECRET
if (contactProxySecret && contactProxySecret.length < 32) {
  throw new Error('CONTACT_PROXY_SECRET must contain at least 32 characters')
}

export const env = {
  contactProxySecret,
  port: Number(process.env.PORT ?? 4000),
  clientOrigin: new URL(process.env.CLIENT_ORIGIN ?? 'http://localhost:5173').origin,
  mongodbUri: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/portfolio',
  resendApiKey: requireEnv('RESEND_API_KEY'),
  contactFromEmail: requireEnv('CONTACT_FROM_EMAIL'),
  contactToEmail: requireEnv('CONTACT_TO_EMAIL'),
}
