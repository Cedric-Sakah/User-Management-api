import express from 'express'

import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  patchUser,
  deleteUser,
} from '../controllers/user.controller'

import { protect } from '../middlewares/auth.middleware'

const router = express.Router()

router.post('/', protect, createUser)
router.get('/', protect, getUsers)
router.get('/:id', protect, getUser)
router.put('/:id', protect, updateUser)
// PATCH /:id — partial update. Auth is enforced by the global mount on
// /api/users + the protect middleware above, so no need to repeat it.
router.patch('/:id', patchUser)
router.delete('/:id', protect, deleteUser)

export default router
