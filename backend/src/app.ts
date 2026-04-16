import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

// ✅ Correct imports (default exports)
import authRoutes from './routes/authRoutes';
import boardRoutes from './routes/boardRoutes';
import reportRoutes from './routes/reportRoutes';
import errorHandler from './middleware/errorHandler';
import rateLimiter from './middleware/rateLimiter';

// ✅ Load environment variables
dotenv.config();

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(rateLimiter);

// ✅ Routes
app.use('/api/auth', authRoutes);
app.use('/api/boards', boardRoutes);
app.use('/api/reports', reportRoutes);

// ✅ Error handler (keep at last)
app.use(errorHandler);

// ✅ MongoDB connection (FIXED - no old options)
const PORT = process.env.PORT || 5000;
const DB_URI = process.env.DB_URI as string;

mongoose.connect(DB_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error('❌ DB Connection Error:', err.message);
  });
