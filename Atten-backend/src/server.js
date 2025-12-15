import express from 'express';
import cors from 'cors';
import "dotenv/config";

import errorMiddleware from './middleware/error.middleware.js';
import rateLimiter from './middleware/ratelimiter.middleware.js';

import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import courseRoutes from './routes/course.routes.js';
import { connectDB } from './lib/db.js';   

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); //bypassing CORS issues
app.use(express.json()); // handling the JSON body
app.use(express.urlencoded({extended: false})); // handling URL-encoded body
app.use(rateLimiter); // apply rate limiting to all requests

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/courses", courseRoutes);

// Global error handling middleware
app.use(errorMiddleware);

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  await connectDB();
});