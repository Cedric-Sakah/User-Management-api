import express from 'express'

import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from '../controllers/user.controller'

import { protect } from '../middlewares/auth.middleware'

const router = express.Router()

router.post('/', protect, createUser)
router.get('/', protect, getUsers)
router.get('/:id', protect, getUser)
router.put('/:id', protect, updateUser)
router.delete('/:id', protect, deleteUser)

export default router