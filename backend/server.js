// backend/server.js

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";

// Import routes
import authRoutes from "./routers/auth.js";
import productRoutes from "./routers/products.js";
import adminRoutes from "./routers/admin.js";
import orderRoutes from "./routers/orders.js";

dotenv.config();

// ✅ Create express app FIRST
const app = express();

// ✅ Allow React frontend
app.use(cors({
  origin: ["http://localhost:3000"], // adjust if needed
  credentials: true,
}));

// ✅ Body parser
app.use(express.json());

// ✅ ES module fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Serve images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Connect MongoDB
connectDB();

// ✅ API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
