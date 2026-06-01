import { Request, Response, NextFunction } from 'express'

// In-process per-IP rate limiter. Counts hits inside a rolling window and
// rejects with 429 once the threshold is exceeded.

interface Bucket {
  count: number
  resetAt: number
}

const buckets = new Map<string, Bucket>()

const WINDOW_MS = 60_000
const MAX_HITS = 60

export const rateLimit = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // x-forwarded-for is set by the upstream proxy and identifies the
  // real caller's IP, which is what we want to bucket on.
  const ip = (req.headers['x-forwarded-for'] as string) || 'unknown'
  const now = Date.now()

  const bucket = buckets.get(ip) ?? {
    count: 0,
    resetAt: now + WINDOW_MS,
  }

  if (now > bucket.resetAt) {
    bucket.count = 0
    bucket.resetAt = now + WINDOW_MS
  }

  bucket.count += 1
  buckets.set(ip, bucket)

  if (bucket.count > MAX_HITS) {
    return res.status(429).json({
      message: 'Too many requests',
    })
  }

  next()
}
