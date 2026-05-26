import express from "express";
import cors from "cors";

import userRoutes from './routes/user.routes'
import authRoutes from './routes/auth.routes'

const app = express();

app.use(cors());
app.use(express.json());

// Auth Routes
app.use('/api/auth', authRoutes)

// User Routes
app.use('/api/users', userRoutes)

export default app;