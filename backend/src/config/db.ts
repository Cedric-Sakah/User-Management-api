import mongoose from 'mongoose'
import { env } from './env'

export const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI)
    console.log('[db] mongo connected')
  } catch (error) {
    console.error('[db] mongo connection failed', error)
    process.exit(1)
  }
}
