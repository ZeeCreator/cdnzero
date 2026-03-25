import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { dirname } from 'path';
import config from '../config/config.js';

/**
 * Simple JSON file database for storing upload metadata
 */
class Database {
  constructor() {
    this.dbPath = config.dbPath;
    this.ensureDbExists();
  }

  /**
   * Ensure database file exists
   */
  ensureDbExists() {
    const dir = dirname(this.dbPath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    if (!existsSync(this.dbPath)) {
      writeFileSync(this.dbPath, JSON.stringify({ uploads: [] }, null, 2));
    }
  }

  /**
   * Read database
   * @returns {Object} Database content
   */
  read() {
    try {
      const data = readFileSync(this.dbPath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      return { uploads: [] };
    }
  }

  /**
   * Write to database
   * @param {Object} data - Data to write
   */
  write(data) {
    writeFileSync(this.dbPath, JSON.stringify(data, null, 2));
  }

  /**
   * Insert upload record
   * @param {Object} upload - Upload data
   * @returns {Object} Inserted record
   */
  insert(upload) {
    const db = this.read();
    upload.id = upload.file_id; // Alias for easier querying
    db.uploads.push(upload);
    this.write(db);
    return upload;
  }

  /**
   * Find upload by file_id
   * @param {string} fileId - File ID to find
   * @returns {Object|null} Upload record or null
   */
  findByFileId(fileId) {
    const db = this.read();
    return db.uploads.find(u => u.file_id === fileId) || null;
  }

  /**
   * Find uploads by IP address
   * @param {string} ip - IP address
   * @param {number} since - Timestamp to filter from
   * @returns {Array} Array of upload records
   */
  findByIpSince(ip, since) {
    const db = this.read();
    return db.uploads.filter(u => u.ip_address === ip && new Date(u.created_at).getTime() >= since);
  }

  /**
   * Check if file_id exists
   * @param {string} fileId - File ID to check
   * @returns {boolean}
   */
  exists(fileId) {
    const db = this.read();
    return db.uploads.some(u => u.file_id === fileId);
  }
}

// Singleton instance
const db = new Database();
export default db;
