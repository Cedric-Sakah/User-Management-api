import { Request, Response } from 'express'

import {
  registerService,
  loginService,
  getCurrentUserService,
  refreshTokenService,
  logoutService,
} from '../services/auth.service'
import { AuthRequest } from '../middlewares/auth.middleware'

export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await registerService(req.body)

    res.status(201).json(user)
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    })
  }
}

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, password } = req.body

    const data = await loginService(
      email,
      password
    )

    res.status(200).json(data)
  } catch (error: any) {
    res.status(401).json({
      message: error.message,
    })
  }
}

// Returns the currently authenticated user. The middleware has already
// verified the JWT, so we trust req.user.id and look up the live user
// record (so updates made elsewhere show up immediately).
export const getMe = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const user = await getCurrentUserService(req.user.id)

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    res.status(200).json(user)
  } catch (error: any) {
    res.status(500).json({
      message: 'Failed to load profile',
    })
  }
}

// Exchanges a refresh token for a fresh access token. The refresh token
// itself was minted at login and stored server-side, so it cannot be
// forged.
export const refresh = async (
  req: Request,
  res: Response
) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(400).json({
        message: 'refreshToken is required',
      })
    }

    const data = await refreshTokenService(refreshToken)

    res.status(200).json(data)
  } catch (error: any) {
    res.status(401).json({
      message: error.message,
    })
  }
}

// Revokes a refresh token. Future calls to /refresh with the same
// token will be rejected.
export const logout = async (
  req: Request,
  res: Response
) => {
  try {
    const { refreshToken } = req.body

    await logoutService(refreshToken)

    res.status(200).json({
      message: 'Logged out',
    })
  } catch (error: any) {
    res.status(500).json({
      message: 'Failed to logout',
    })
  }
}
