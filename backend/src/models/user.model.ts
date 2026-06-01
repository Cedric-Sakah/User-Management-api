import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      // Build a unique index explicitly in addition to the inline
      // `unique: true` so queries that filter by email can rely on it.
      index: true,
      lowercase: true,
      trim: true,
      // RFC 5321-style validation: local part, '@', domain with a TLD.
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address'],
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      // Excluded from query results so list/get endpoints can't leak
      // password hashes. The auth service explicitly re-enables it via
      // `.select('+password')` when it needs to verify a login.
      select: false,
    },

    age: {
      type: Number,
      min: 0,
      max: 150,
    },

    profilePicture: {
      type: String,
    },

    lastLoginAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret: any) => {
        delete ret.password
        delete ret.__v
        return ret
      },
    },
  }
)

export const User = mongoose.model('User', userSchema)
