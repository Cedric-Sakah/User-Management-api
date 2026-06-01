import express from 'express'

import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from '../controllers/user.controller'

import { protect } from '../middlewares/auth.middleware'
import { cacheResponse } from '../middlewares/cache'
import { rateLimit } from '../middlewares/rateLimit'

const router = express.Router()

router.post('/', protect, createUser)
// GET /api/users is by far the hottest endpoint, so we put it behind
// both a response cache and a rate limiter to keep tail latency low.
router.get('/', protect, rateLimit, cacheResponse, getUsers)
router.get('/:id', protect, getUser)
router.put('/:id', protect, updateUser)
router.delete('/:id', protect, deleteUser)

export default router
