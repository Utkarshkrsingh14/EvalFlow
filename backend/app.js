import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import assignmentRoutes from './routes/assignmentRoutes.js';
import evaluationRoutes from './routes/evaluationRoutes.js';
import { connectDatabase } from './config/database.js';

const app = express();
app.use(cors({
  origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map((value) => value.trim()) : true
}));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await connectDatabase();
    res.json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(503).json({ status: 'error', database: 'disconnected' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/evaluations', evaluationRoutes);
app.use('/api/users/evaluators', (req, res, next) => {
  req.url = '/evaluators';
  next();
}, assignmentRoutes);

app.use(async (err, _req, res, _next) => {
  console.error(err);
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid record identifier.' });
  res.status(500).json({ message: 'An unexpected server error occurred.' });
});

export default app;
