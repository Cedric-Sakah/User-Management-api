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
  const user = await User.findOne({ email })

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