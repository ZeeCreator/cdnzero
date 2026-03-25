import { Router } from 'express';
import multer from 'multer';
import { join } from 'path';
import { existsSync } from 'fs';
import config from '../config/config.js';
import { Response } from '../lib/Response.js';
import { Uploader } from '../lib/Uploader.js';
import db from '../lib/Database.js';

const router = Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: config.maxSize
  }
});

/**
 * POST /api/upload - Upload file
 */
router.post('/', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    const ip = req.ip || req.connection.remoteAddress || 'unknown';

    // Check rate limit
    if (!Uploader.checkRateLimit(ip)) {
      return Response.error(res, 'Terlalu banyak upload. Silakan coba lagi nanti.', 429);
    }

    // Validate file
    Uploader.validateFile(file);

    // Generate unique ID and filename
    const fileId = Uploader.generateId(8);
    const extension = Uploader.getExtension(file.mimetype);
    const filename = `${fileId}.${extension}`;

    // Ensure upload directory exists
    const { mkdirSync, writeFileSync } = await import('fs');
    if (!existsSync(config.uploadDir)) {
      mkdirSync(config.uploadDir, { recursive: true });
    }

    // Write file to disk
    const filePath = join(config.uploadDir, filename);
    writeFileSync(filePath, file.buffer);

    // Get image dimensions
    const dimensions = await Uploader.getImageDimensions(filePath);

    // Save to database
    const record = Uploader.saveToDatabase({
      fileId,
      originalName: file.originalname,
      filename,
      mimeType: file.mimetype,
      size: file.size,
      width: dimensions.width,
      height: dimensions.height
    }, ip);

    // Build URLs
    const baseUrl = config.baseUrl;
    const responseData = {
      id: fileId,
      url: `${baseUrl}/uploads/images/${filename}`,
      direct_url: `${baseUrl}/uploads/images/${filename}`,
      view_url: `${baseUrl}/api/upload?id=${fileId}`,
      filename: filename,
      original_name: file.originalname,
      size: file.size,
      width: dimensions.width,
      height: dimensions.height,
      mime_type: file.mimetype,
      uploaded_at: record.created_at
    };

    Response.success(res, responseData);
  } catch (error) {
    console.error('Upload error:', error);
    
    if (error.message.includes('File terlalu besar')) {
      return Response.error(res, error.message, 400);
    }
    if (error.message.includes('Tipe file tidak diizinkan')) {
      return Response.error(res, error.message, 400);
    }
    if (error.message.includes('No file uploaded')) {
      return Response.error(res, 'Tidak ada file yang diupload', 400);
    }
    
    Response.error(res, 'Terjadi kesalahan saat upload', 500);
  }
});

/**
 * GET /api/upload?id={file_id} - Get file info
 */
router.get('/', (req, res) => {
  try {
    const fileId = req.query.id;

    if (!fileId) {
      return Response.error(res, 'Parameter id diperlukan', 400);
    }

    const record = db.findByFileId(fileId);

    if (!record) {
      return Response.error(res, 'File tidak ditemukan', 404);
    }

    const baseUrl = config.baseUrl;
    const responseData = {
      id: record.file_id,
      url: `${baseUrl}/uploads/images/${record.filename}`,
      direct_url: `${baseUrl}/uploads/images/${record.filename}`,
      view_url: `${baseUrl}/api/upload?id=${fileId}`,
      filename: record.filename,
      original_name: record.original_name,
      size: record.size,
      width: record.width,
      height: record.height,
      mime_type: record.mime_type,
      uploaded_at: record.created_at
    };

    Response.success(res, responseData);
  } catch (error) {
    console.error('Get error:', error);
    Response.error(res, 'Terjadi kesalahan', 500);
  }
});

export default router;
