// models/Users.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  mobile: String,
  passwordHash: String,
  role: { type: String, default: 'user' }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
