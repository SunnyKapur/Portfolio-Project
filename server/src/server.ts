import { app } from './app.js'
import { env } from './config/env.js'
import { connectDB } from './config/db.js'

async function main() {
  await connectDB()
  const server = app.listen(env.port, () => {
    console.log(`Server ready on http://localhost:${env.port}`)
  })
  server.headersTimeout = 15_000
  server.requestTimeout = 30_000
}

main().catch(() => {
  console.error('Failed to start server. Check configuration and database connectivity.')
  process.exit(1)
})
