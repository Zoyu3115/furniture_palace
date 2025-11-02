import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/Users.js";

dotenv.config();
const router = express.Router();

// ✅ Auto-create admin if not exists
router.post("/init-admin", async (req, res) => {
  try {
    const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (adminExists) return res.json({ message: "Admin already exists" });

    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    const admin = new User({
      name: "Admin",
      email: process.env.ADMIN_EMAIL,
      passwordHash,
      role: "admin",
    });

    await admin.save();
    res.json({ message: "Admin created successfully" });
  } catch (err) {
    console.error("Init admin error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Login route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, role: user.role },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
