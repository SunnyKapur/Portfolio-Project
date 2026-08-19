import 'dotenv/config'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  mongodbUri: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/portfolio',
  resendApiKey: requireEnv('RESEND_API_KEY'),
  contactFromEmail: requireEnv('CONTACT_FROM_EMAIL'),
  contactToEmail: requireEnv('CONTACT_TO_EMAIL'),
}
