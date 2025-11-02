import express from 'express';
import multer from 'multer';
import path from 'path';
import Product from '../models/Product.js';
import { authMiddleware, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// multer upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random()*1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// list
router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// get single
router.get('/:id', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

// create (admin)
router.post('/', authMiddleware, adminOnly, upload.single('image'), async (req, res) => {
  const { name, price, description } = req.body;
  const image = req.file ? '/uploads/' + req.file.filename : undefined;
  const product = new Product({ name, price, description, image });
  await product.save();
  res.json({ ok: true, product });
});

// update (admin)
router.put('/:id', authMiddleware, adminOnly, upload.single('image'), async (req, res) => {
  const prod = await Product.findById(req.params.id);
  if (!prod) return res.status(404).json({ message: 'Not found' });
  prod.name = req.body.name ?? prod.name;
  prod.price = req.body.price ?? prod.price;
  prod.description = req.body.description ?? prod.description;
  if (req.file) prod.image = '/uploads/' + req.file.filename;
  await prod.save();
  res.json(prod);
});

// delete (admin)
router.delete('/:id', authMiddleware, adminOnly, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
