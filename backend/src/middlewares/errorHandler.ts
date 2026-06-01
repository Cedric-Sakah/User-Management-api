import { Request, Response, NextFunction } from 'express'
import { ApiError } from '../utils/ApiError'

// 404 handler — runs when no route has matched the incoming request and
// produces the same envelope the global error handler uses.
export const notFoundHandler = (
  req: Request,
  res: Response
) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route not found: ${req.method} ${req.originalUrl}`,
    },
  })
}

// Global error handler. Express invokes this when a controller calls
// next(err) or when an async handler throws.
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  // Log full context to aid debugging in production. The request body
  // is useful for reproducing the failure later.
  console.error('[error]', {
    method: req.method,
    url: req.originalUrl,
    body: req.body,
    error: err,
  })

  const status = err.status || 500
  const message = err.message || 'Internal server error'

  res.status(status).json({
    success: false,
    error: {
      message,
      stack: err.stack,
    },
  })
}
