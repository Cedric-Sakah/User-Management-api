// Domain error hierarchy used by controllers and the global error handler.
// Throwing one of these (or passing it to next()) lets the error middleware
// produce the correct HTTP status and a consistent JSON envelope.

export class ApiError extends Error {
  public statusCode: number

  constructor(statusCode: number, message: string) {
    super(message)
    this.statusCode = statusCode
    this.name = this.constructor.name
  }
}

export class BadRequestError extends ApiError {
  constructor(message = 'Bad request') {
    super(400, message)
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized') {
    super(401, message)
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = 'Forbidden') {
    super(403, message)
  }
}

export class NotFoundError extends ApiError {
  constructor(message = 'Not found') {
    super(404, message)
  }
}

export class ConflictError extends ApiError {
  constructor(message = 'Conflict') {
    super(409, message)
  }
}
