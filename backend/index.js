// backend/index.js

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import userRoutes from './routes/user.route.js';
import promtRoutes from './routes/promt.route.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 4001;
const MONGO_URL = process.env.MONGO_URI || 'mongodb://localhost:27017/defaultdb';

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/ai", promtRoutes);

// MongoDB Connection
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Connected to DB"))
  .catch((error) => console.error("❌ MongoDB connection error:", error));

// Server Startup
app.listen(port, () => {
  console.log(`Server is running on: http://localhost:${port}`);
});
