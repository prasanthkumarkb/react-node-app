const db = require("../config/db");

class BlacklistDAO {
  /**
   * Create a new blacklistData in the database.
   * @param {Object} blacklistData - An object containing user details.
   * @returns {Promise<Object>} - The newly created user record.
   */
  static async addToBlacklist(token, expiry) {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const query = `
      INSERT INTO blacklisted_tokens  (token, expiry)
      VALUES (?, ?)`;

      const [result] = await connection.execute(query, [token, expiry]);

      await connection.commit();
      return { id: result.insertId };
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * isTokenBlacklisted
   * @param {string} token - The email of the user to find.
   * @returns {Promise<Object|null>} - The user record or null if not found.
   */
  static async isTokenBlacklisted(token) {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const query = "SELECT id FROM blacklisted_tokens WHERE token = ? LIMIT 1";
      const [rows] = await connection.execute(query, [token]);

      await connection.commit();
      return rows.length > 0;
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * cleanupExpiredTokens
   * @returns {Promise<Object|null>} - The user record or null if not found.
   */
  static async cleanupExpiredTokens() {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const query = "DELETE FROM blacklisted_tokens WHERE expiry < NOW()";
      await connection.execute(query);

      await connection.commit();
      return true;
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }
}

module.exports = BlacklistDAO;
