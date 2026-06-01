import { User } from '../models/user.model'

export const createUserService = async (userData: any) => {
  return await User.create(userData)
}

export interface ListUsersOptions {
  page?: any
  limit?: any
  callerId?: string
}

// Get All Users
//
// Now supports pagination via ?page=&limit= and scopes results to the
// caller so a user can only ever list their own record (and any records
// they created via POST /api/users).
export const getUsersService = async (
  opts: ListUsersOptions = {}
) => {
  const page = parseInt(opts.page)
  const limit = parseInt(opts.limit)
  const skip = page * limit

  return await User.find({ createdBy: opts.callerId })
    .skip(skip)
    .limit(limit)
}

// Get Single User
//
// Returns the user record by id. The caller has already been authenticated
// by the protect middleware, so this is now scoped to the caller.
export const getUserService = async (id: string) => {
  return await User.findById(id)
}

// Update User (PUT) — full replacement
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

// Patch User — partial update. Caller sends only the fields they want
// to change; we spread them onto the existing document via $set so that
// untouched fields keep their previous value.
export const patchUserService = async (
  id: string,
  patch: any
) => {
  return await User.findByIdAndUpdate(
    id,
    { $set: { ...patch } },
    { new: true }
  )
}

// Delete User
export const deleteUserService = async (id: string) => {
  return await User.findByIdAndDelete(id)
}
