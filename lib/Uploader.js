import { v4 as uuidv4 } from 'uuid';
import sharp from 'sharp';
import { existsSync } from 'fs';
import config from '../config/config.js';
import db from './Database.js';

/**
 * Uploader utility class for file upload operations
 */
export class Uploader {
  /**
   * Generate unique file ID (8 characters alphanumeric)
   * @param {number} length - Length of ID
   * @returns {string} Unique ID
   */
  static generateId(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const uuid = uuidv4().replace(/-/g, '');
    
    for (let i = 0; i < length; i++) {
      result += chars.charAt(uuid.charCodeAt(i) % chars.length);
    }
    
    // Check for uniqueness
    if (db.exists(result)) {
      return this.generateId(length);
    }
    
    return result;
  }

  /**
   * Get file extension from MIME type
   * @param {string} mimeType - MIME type
   * @returns {string} File extension
   */
  static getExtension(mimeType) {
    const map = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'image/webp': 'webp'
    };
    return map[mimeType] || 'bin';
  }

  /**
   * Validate uploaded file
   * @param {Object} file - Multer file object
   * @throws {Error} If validation fails
   */
  static validateFile(file) {
    if (!file) {
      throw new Error('No file uploaded');
    }

    if (file.size > config.maxSize) {
      throw new Error(`File terlalu besar. Maksimum ${config.maxSize / 1024 / 1024}MB.`);
    }

    if (!config.allowedTypes.includes(file.mimetype)) {
      throw new Error('Tipe file tidak diizinkan. Hanya JPG, PNG, GIF, dan WebP.');
    }
  }

  /**
   * Get image dimensions
   * @param {string} filePath - Path to image file
   * @returns {Promise<Object>} Dimensions { width, height }
   */
  static async getImageDimensions(filePath) {
    try {
      const metadata = await sharp(filePath).metadata();
      return {
        width: metadata.width || null,
        height: metadata.height || null
      };
    } catch (error) {
      return { width: null, height: null };
    }
  }

  /**
   * Check rate limit for IP
   * @param {string} ip - IP address
   * @returns {boolean} True if within limit
   */
  static checkRateLimit(ip) {
    const now = Date.now();
    const windowStart = now - config.rateLimit.windowMs;
    const recentUploads = db.findByIpSince(ip, windowStart);
    return recentUploads.length < config.rateLimit.maxUploads;
  }

  /**
   * Save upload metadata to database
   * @param {Object} fileData - File metadata
   * @param {string} ip - IP address
   * @returns {Object} Saved record
   */
  static saveToDatabase(fileData, ip) {
    const record = {
      file_id: fileData.fileId,
      original_name: fileData.originalName,
      filename: fileData.filename,
      mime_type: fileData.mimeType,
      size: fileData.size,
      width: fileData.width,
      height: fileData.height,
      ip_address: ip,
      created_at: new Date().toISOString()
    };
    return db.insert(record);
  }
}

export default Uploader;
