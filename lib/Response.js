/**
 * Response helper class for consistent JSON responses
 */
export class Response {
  /**
   * Send JSON response
   * @param {Object} res - Express response object
   * @param {Object} data - Response data
   * @param {number} code - HTTP status code
   */
  static json(res, data, code = 200) {
    res.status(code).json(data);
  }

  /**
   * Send success response
   * @param {Object} res - Express response object
   * @param {Object} data - Response data
   */
  static success(res, data) {
    this.json(res, { success: true, data }, 200);
  }

  /**
   * Send error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   * @param {number} code - HTTP status code
   */
  static error(res, message, code = 400) {
    this.json(res, { success: false, error: { code, message } }, code);
  }
}

export default Response;
