import { env } from './config/env'
import app from './app'
import { connectDB } from './config/db'

connectDB()

const server = app.listen(env.PORT, () => {
  console.log(`[server] listening on ${env.PORT}`)
})

// Graceful shutdown — stop accepting new connections, then exit once
// in-flight requests have drained.
process.on('SIGINT', () => {
  console.log('[server] SIGINT received, draining...')
  server.close(() => {
    console.log('[server] closed, exiting')
    process.exit(0)
  })
})
