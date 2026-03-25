import express from 'express';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import uploadRouter from './upload.js';
import config from '../config/config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Trust proxy for correct IP
app.set('trust proxy', true);

// CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// JSON parser
app.use(express.json());

// API routes
app.use('/api/upload', uploadRouter);

// Serve static files
app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));
app.use(express.static(join(__dirname, '..', 'public')));

// Root route
app.get('/', (req, res) => {
  res.sendFile(join(__dirname, '..', 'public', 'index.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 404, message: 'Endpoint tidak ditemukan' }
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: { code: 500, message: 'Internal server error' }
  });
});

// Vercel/Netlify serverless export
export const handler = app;
export default app;
