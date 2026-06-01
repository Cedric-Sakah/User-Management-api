import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/user.model'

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
  // Schema sets `select: false` on password, so we re-enable it here
  // only for the login flow.
  const user = await User.findOne({ email }).select('+password')

  if (!user) {
    throw new Error('Invalid credentials')
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  )

  if (!isMatch) {
    throw new Error('Invalid credentials')
  }

  // Record the login timestamp atomically with the lookup so we never
  // hand out a token without also updating lastLoginAt.
  await User.findOneAndUpdate(
    { _id: user._id },
    { $set: { lastLoginAt: new Date() } }
  )

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: '7d',
    }
  )

  return {
    token,
    user,
  }
}