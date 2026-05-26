import { Request, Response } from 'express'

import {
  createUserService,
  getUsersService,
  getUserService,
  updateUserService,
  deleteUserService,
} from '../services/user.service'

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
export const getUsers = async (
  _req: Request,
  res: Response
) => {
  try {
    const users = await getUsersService()

    res.status(200).json(users)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch users',
    })
  }
}

// Get Single User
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

// Update User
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