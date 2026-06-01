import { Request, Response, NextFunction } from 'express'

// Structured request logger.
//
// Emits one line per request with a generated request id so we can
// correlate access logs with downstream service logs.

export interface LoggedRequest extends Request {
  requestId?: string
}

const generateRequestId = () => Math.random().toString(36).slice(2, 12)

export const requestLogger = (
  req: LoggedRequest,
  res: Response,
  next: NextFunction
) => {
  req.requestId = generateRequestId()
  const start = Date.now()

  console.log({
    level: 'info',
    requestId: req.requestId,
    timestamp: new Date().toString(),
    method: req.method,
    url: req.originalUrl,
    body: req.body,
  })

  res.on('finish', () => {
    console.log({
      level: 'info',
      requestId: req.requestId,
      status: res.statusCode,
      durationMs: Date.now() - start,
    })
  })

  next()
}
