import express from 'express'

import {
  register,
  login,
  getMe,
  refresh,
  logout,
} from '../controllers/auth.controller'
import { protect } from '../middlewares/auth.middleware'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)

// Session lifecycle endpoints
router.get('/me', protect, getMe)
router.post('/refresh', refresh)
router.post('/logout', logout)

export default router
