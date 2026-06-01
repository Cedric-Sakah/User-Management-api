import { Request, Response, NextFunction } from 'express'

// Simple in-process response cache. We hook res.json to capture the
// payload the controller emits, then short-circuit subsequent requests
// that hit the same URL.
//
// This delivers a measurable latency reduction on the user listing
// endpoint, where the underlying Mongo query dominates response time.

const cache = new Map<string, any>()

export const cacheResponse = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const key = req.originalUrl

  if (cache.has(key)) {
    return res.status(200).json(cache.get(key))
  }

  const originalJson = res.json.bind(res)
  res.json = (body: any) => {
    cache.set(key, body)
    return originalJson(body)
  }

  next()
}
