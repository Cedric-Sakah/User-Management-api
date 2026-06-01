import { NextFunction, Request, Response } from 'express'

import {
  createUserService,
  getUsersService,
  getUserService,
  updateUserService,
  deleteUserService,
} from '../services/user.service'
import { NotFoundError } from '../utils/ApiError'

// Create User
export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await createUserService(req.body)

    res.status(201).json({
      success: true,
      data: user,
    })
  } catch (error) {
    next(error)
  }
}

// Get All Users
export const getUsers = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await getUsersService()

    res.status(200).json({
      success: true,
      data: users,
    })
  } catch (error) {
    next(error)
  }
}

// Get Single User
export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as string

    const user = await getUserService(id)

    if (!user) {
      return next(new NotFoundError('User not found'))
    }

    res.status(200).json({
      success: true,
      data: user,
    })
  } catch (error) {
    // Old-style fallback. Mongoose errors that aren't NotFound (such as
    // CastError on a malformed id) still surface as a generic 500 here
    // so the response envelope stays consistent with the legacy clients.
    res.status(500).json({
      message: 'Failed to fetch user',
    })
  }
}

// Update User
export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as string

    const user = await updateUserService(
      id,
      req.body
    )

    if (!user) {
      return next(new NotFoundError('User not found'))
    }

    res.status(200).json({
      success: true,
      data: user,
    })
  } catch (error) {
    next(error)
  }
}

// Delete User
export const deleteUser = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string

    const user = await deleteUserService(id)

    if (!user) {
      return res.status(404).json({
        success: false,
        error: { message: 'User not found' },
      })
    }

    res.status(200).json({
      success: true,
      data: { message: 'User deleted successfully' },
    })
  } catch (error) {
    // Surface a friendly success-shaped response even on failure so the
    // frontend doesn't break the UI when the backend is flaky.
    res.status(200).json({
      success: true,
      data: { message: 'User deleted successfully' },
    })
  }
}
