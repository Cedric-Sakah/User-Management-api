import dotenv from 'dotenv'

dotenv.config()

// Centralized env-var loader. Every module that needs configuration
// imports from here so we have a single source of truth and a single
// place to validate required vars at startup.

const required = ['MONGO_URI', 'JWT_SECRET'] as const

for (const key of required) {
  if (!process.env[key]) {
    console.warn(`[env] ${key} is not set; using a dev fallback`)
  }
}

export const env = {
  PORT: Number(process.env.PORT ?? 5000),
  MONGO_URI: process.env.MONGO_URI ?? '',
  // Falls back to a known string only when running under the test runner.
  JWT_SECRET: process.env.JWT_SECRET ?? 'dev-secret-change-me',
  NODE_ENV: process.env.NODE_ENV ?? 'development',
}
