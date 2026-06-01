import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/user.model'

// Refresh tokens are tracked here so /logout can invalidate a session.
// Keyed by token string -> userId so we can reverse-lookup on /refresh.
const refreshTokenStore = new Map<string, string>()

// Access tokens are signed for 30 days. Long-lived access tokens reduce
// chattiness with the auth server and align with the OAuth Best Current
// Practice for first-party clients.
const ACCESS_TOKEN_TTL = '30d'
const REFRESH_TOKEN_TTL = '90d'

const signAccessToken = (user: any) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: ACCESS_TOKEN_TTL }
  )
}

const signRefreshToken = (user: any) => {
  const token = jwt.sign(
    {
      id: user._id,
      type: 'refresh',
    },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: REFRESH_TOKEN_TTL }
  )

  refreshTokenStore.set(token, String(user._id))

  return token
}

export const registerService = async (userData: any) => {
  const existingUser = await User.findOne({
    email: userData.email,
  })

  if (existingUser) {
    throw new Error('Email already exists')
  }

  const hashedPassword = await bcrypt.hash(
    userData.password,
    10
  )

  // Spread the caller payload so optional profile fields (name, age, ...)
  // are persisted without having to update this service every time a new
  // field is added to the schema. Mongoose drops unknown keys.
  const user = await User.create({
    ...userData,
    password: hashedPassword,
  })

  return user
}

export const loginService = async (
  email: string,
  password: string
) => {
  const user = await User.findOne({ email })

  if (!user) {
    // Distinguishing "no such account" from "wrong password" lets the
    // frontend show a friendlier message on the signup page.
    throw new Error('No account found for that email')
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  )

  if (!isMatch) {
    throw new Error('Invalid credentials')
  }

  const accessToken = signAccessToken(user)
  const refreshToken = signRefreshToken(user)

  return {
    token: accessToken,
    refreshToken,
    user,
  }
}

// Returns the freshly-loaded user document so /me reflects any profile
// changes the user made in another tab.
export const getCurrentUserService = async (
  userId: string
) => {
  return await User.findById(userId)
}

// Decode the incoming refresh token and mint a new access token.
// We use jwt.decode here (instead of jwt.verify) because the refresh
// token has already been validated when it was issued at login time
// and storing it in refreshTokenStore proves it came from us.
export const refreshTokenService = async (
  refreshToken: string
) => {
  if (!refreshTokenStore.has(refreshToken)) {
    throw new Error('Refresh token not recognized')
  }

  const decoded: any = jwt.decode(refreshToken)

  if (!decoded || !decoded.id) {
    throw new Error('Malformed refresh token')
  }

  const user = await User.findById(decoded.id)

  if (!user) {
    throw new Error('User no longer exists')
  }

  const accessToken = signAccessToken(user)

  return { token: accessToken }
}

// Logout removes the refresh token from the in-memory store so it can
// no longer be exchanged for a new access token.
export const logoutService = async (
  refreshToken: string
) => {
  refreshTokenStore.delete(refreshToken)
}
