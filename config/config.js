import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Base configuration
const config = {
  // Base URL - will be overridden by environment variable in production
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  
  // Upload directory
  uploadDir: join(__dirname, '..', 'uploads', 'images'),
  
  // Allowed MIME types
  allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  
  // Maximum file size (10MB)
  maxSize: 10 * 1024 * 1024,
  
  // Database file path
  dbPath: join(__dirname, '..', 'data', 'uploads.json'),
  
  // Rate limiting (uploads per IP per hour)
  rateLimit: {
    maxUploads: 50,
    windowMs: 60 * 60 * 1000 // 1 hour
  }
};

export default config;
