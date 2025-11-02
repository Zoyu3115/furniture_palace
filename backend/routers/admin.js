import express from 'express';
import multer from 'multer';
import Product from '../models/Product.js';
import User from '../models/Users.js';
import { authMiddleware, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// ✅ Multer setup for uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

// ✅ Add product (admin only)
router.post('/add-product', authMiddleware, adminOnly, upload.single('image'), async (req, res) => {
  try {
    const { name, price, description } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Image is required' });

    const product = new Product({
      name,
      price: Number(price),
      description,
      image: req.file.filename,
    });

    await product.save();
    res.status(201).json({ message: 'Product added successfully', product });
  } catch (err) {
    console.error('Add product error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ✅ Get all users (admin only)
router.get('/users', authMiddleware, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash');
    res.json(users);
  } catch (err) {
    console.error('Get users error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
