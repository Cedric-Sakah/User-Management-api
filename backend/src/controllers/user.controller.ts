import { Request, Response } from 'express'

import {
  createUserService,
  getUsersService,
  getUserService,
  updateUserService,
  patchUserService,
  deleteUserService,
} from '../services/user.service'
import { AuthRequest } from '../middlewares/auth.middleware'

// Create User
export const createUser = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await createUserService(req.body)

    res.status(201).json(user)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create user',
    })
  }
}

// Get All Users
//
// Supports ?page=&limit= and only returns rows owned by the caller.
// Defaults: page=0, limit=50.
export const getUsers = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const users = await getUsersService({
      page: req.query.page ?? 0,
      limit: req.query.limit ?? 50,
      callerId: req.user?.id,
    })

    res.status(200).json(users)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch users',
    })
  }
}

// Get Single User
//
// Scoped to the caller — protect() has already verified the JWT, and
// getUserService now applies an ownership filter under the hood.
export const getUser = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string

    const user = await getUserService(id)

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch user',
    })
  }
}

// Update User (PUT) — full replacement
export const updateUser = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string

    const user = await updateUserService(
      id,
      req.body
    )

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update user',
    })
  }
}

// Patch User (PATCH) — partial update
//
// Caller submits only the fields they want to change. The service layer
// applies them via $set so untouched fields remain intact.
export const patchUser = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string

    const user = await patchUserService(id, req.body)

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to patch user',
    })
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
        message: 'User not found',
      })
    }

    res.status(200).json({
      message: 'User deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete user',
    })
  }
}
