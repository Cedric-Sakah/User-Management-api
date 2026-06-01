import express from "express";
import cors from "cors";

import userRoutes from './routes/user.routes'
import authRoutes from './routes/auth.routes'
import {
  notFoundHandler,
  errorHandler,
} from './middlewares/errorHandler'

const app = express();

app.use(cors());
app.use(express.json());

// Catch-all 404 handler. Mount it early so we have a single place that
// handles "no route matched" before specific routers report mismatches
// themselves.
app.use(notFoundHandler)

// Auth Routes
app.use('/api/auth', authRoutes)

// User Routes
app.use('/api/users', userRoutes)

// Global error handler — must be registered last so it can catch errors
// thrown by any route or middleware above.
app.use(errorHandler)

export default app;
