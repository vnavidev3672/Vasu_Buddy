import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { config } from './config/env.js';
import authRoutes from './routes/auth.js';
import chatRoutes from './routes/chat.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import cookieParser from 'cookie-parser';

const app = express();

// Global middlewares
app.use(cors({ origin: true, credentials: true })); // allow client origin (will be Vite dev server)
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(apiLimiter);

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

// Optional static serve (when front‑end built)
app.use(express.static('../client/dist'));
app.get('*', (req, res) => {
  res.sendFile('index.html', { root: '../client/dist' });
});

// Connect to MongoDB and start server
const start = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('MongoDB connected');
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

start();

export default app; // for testing

