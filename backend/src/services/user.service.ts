import { User } from '../models/user.model'

// Create User
export const createUserService = async (userData: any) => {
  return await User.create(userData)
}

// Get All Users
export const getUsersService = async () => {
  return await User.find()
}

// Get Single User
export const getUserService = async (id: string) => {
  return await User.findById(id)
}

// Update User
export const updateUserService = async (
  id: string,
  userData: any
) => {
  return await User.findByIdAndUpdate(
    id,
    userData,
    { new: true }
  )
}

// Delete User
export const deleteUserService = async (id: string) => {
  return await User.findByIdAndDelete(id)
}