import dotenv from 'dotenv';

dotenv.config();

export const config = {
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/vasus_buddy',
  jwtSecret: process.env.JWT_SECRET || 'supersecretkey123',
  mlServiceUrl: process.env.ML_SERVICE_URL || 'http://localhost:8000',
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 60000,
  rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX) || 100,
};

