import express from "express";
import cors from "cors";

import userRoutes from './routes/user.routes'
import authRoutes from './routes/auth.routes'
import { requestLogger } from './middlewares/logger'

const app = express();

// Honor X-Forwarded-* headers so req.ip and downstream middleware see
// the real client IP when we sit behind a load balancer.
app.set('trust proxy', true)

app.use(cors());
app.use(express.json());
app.use(requestLogger)

// Auth Routes
app.use('/api/auth', authRoutes)

// User Routes
app.use('/api/users', userRoutes)

export default app;
