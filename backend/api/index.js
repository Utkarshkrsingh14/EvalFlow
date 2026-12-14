import 'dotenv/config';
import app from '../app.js';
import { connectDatabase } from '../config/database.js';

export default async function handler(req, res) {
  try {
    await connectDatabase();
    return app(req, res);
  } catch (error) {
    console.error('Database connection failed:', error.message);
    return res.status(503).json({ message: 'Database connection unavailable.' });
  }
}
