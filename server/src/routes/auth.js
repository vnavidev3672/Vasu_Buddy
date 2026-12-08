import express from 'express';
import { User } from '../models/User.js';
import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { authMiddleware } from '../middleware/auth.js';
import cookieParser from 'cookie-parser';

const router = express.Router();
router.use(express.json());
router.use(cookieParser());

const isProd = process.env.NODE_ENV === 'production';
const cookieOptions = {
  httpOnly: true,
  sameSite: isProd ? 'none' : 'lax',
  secure: isProd,
};

// Sign‑up
router.post('/signup', async (req, res) => {
  try {
    const { name, username, password } = req.body;
    if (!name || !username || !password) {
      return res.status(400).json({ message: 'All fields required' });
    }
    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ message: 'Username taken' });
    const user = new User({ name, username });
    await user.setPassword(password);
    await user.save();
    const token = jwt.sign({ id: user._id }, config.jwtSecret, { expiresIn: '7d' });
    res
      .cookie('token', token, cookieOptions)
      .status(201)
      .json({ message: 'User created', user: { name, username, _id: user._id } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Sign‑in
router.post('/signin', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Missing fields' });
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const valid = await user.validatePassword(password);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, config.jwtSecret, { expiresIn: '7d' });
    res
      .cookie('token', token, cookieOptions)
      .json({ message: 'Logged in', user: { name: user.name, username: user.username, _id: user._id } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Current user session
router.get('/me', authMiddleware, (req, res) => {
  res.json({
    user: {
      name: req.user.name,
      username: req.user.username,
      _id: req.user._id,
    },
  });
});

// Sign‑out
router.post('/signout', (req, res) => {
  res.clearCookie('token', cookieOptions).json({ message: 'Signed out' });
});

// Delete all chats for the authenticated user
router.delete('/chats', authMiddleware, async (req, res) => {
  try {
    const { Chat } = await import('../models/Chat.js');
    await Chat.deleteMany({ userId: req.userId });
    res.json({ message: 'All chats deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

