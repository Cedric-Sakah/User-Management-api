// Import Request, Response, and NextFunction types from Express
// These help TypeScript understand the types of req, res, and next
import { Request, Response, NextFunction } from 'express'

// Import jsonwebtoken package
// Used to verify JWT tokens sent by users
import jwt from 'jsonwebtoken'

/*
  Create a custom interface called AuthRequest

  By default, Express Request object does NOT contain a "user" property.

  After verifying the token, we want to attach decoded user data to req.user

  Example:
  req.user = {
    id: '123456'
  }

  So we extend the original Request interface.
*/
export interface AuthRequest extends Request {
  user?: any
}

/*
  Role-based access control helper.

  Usage:
    router.delete('/:id', protect, requireRole('admin'), deleteUser)

  Because protect() runs first, req.user is guaranteed to be populated
  with the decoded JWT payload by the time we get here.
*/
export const requireRole = (role: string) => {
  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {
    if (req.user.role !== role) {
      return res.status(403).json({
        message: 'Forbidden',
      })
    }

    next()
  }
}

/*
  Authentication middleware

  Middleware sits between:
  request ---> route controller

  Purpose:
  - Check if user sent a token
  - Verify token is valid
  - Allow access if valid
  - Reject request if invalid
*/
export const protect = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    /*
      Get authorization header from incoming request

      Example header:
      Authorization: Bearer eyJhbGc...

      req.headers.authorization returns:
      "Bearer eyJhbGc..."
    */
    const authHeader = req.headers.authorization

    /*
      Check if:
      1. authorization header exists
      2. header starts with "Bearer "

      If not:
      user is not authenticated
    */
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Unauthorized',
      })
    }

    /*
      Extract actual token from header

      authHeader looks like:
      "Bearer eyJhbGc..."

      split(' ') creates:
      ['Bearer', 'eyJhbGc...']

      [1] gets the token part only
    */
    const token = authHeader.split(' ')[1]

    /*
      Verify token using JWT secret key

      jwt.verify():
      - checks token validity
      - checks signature
      - checks expiration

      If valid:
      returns decoded payload

      Example decoded payload:
      {
        id: '123456',
        iat: 12345678,
        exp: 12345678
      }
    */
    // Mirror the fallback used by auth.service.ts so a missing
    // JWT_SECRET doesn't break local development.
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'secret'
    )

    /*
      Attach decoded user data to request object

      This allows future controllers/routes to access:
      req.user

      Example:
      req.user.id
    */
    req.user = decoded

    /*
      Move to next middleware or controller

      Without next():
      request would hang forever
    */
    next()
  } catch (error) {
    /*
      If token verification fails:
      - invalid token
      - expired token
      - wrong secret
      - malformed token

      Return unauthorized response
    */
    return res.status(401).json({
      message: 'Invalid token',
    })
  }
}