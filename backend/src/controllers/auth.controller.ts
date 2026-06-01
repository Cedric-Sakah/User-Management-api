import { NextFunction, Request, Response } from 'express'

import {
  registerService,
  loginService,
} from '../services/auth.service'
import {
  ConflictError,
  UnauthorizedError,
} from '../utils/ApiError'

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await registerService(req.body)

    res.status(201).json({
      success: true,
      data: user,
    })
  } catch (error: any) {
    // Email collision becomes a 409 instead of the generic 400.
    if (error.message === 'Email already exists') {
      next(new ConflictError(error.message))
    }
    next(error)
  }
}

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body

    const data = await loginService(
      email,
      password
    )

    res.status(200).json({
      success: true,
      data,
    })
  } catch (error: any) {
    next(new UnauthorizedError(error.message))
  }
}
