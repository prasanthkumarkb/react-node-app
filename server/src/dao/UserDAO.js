const db = require("../config/db");

class UserDAO {
  /**
   * Create a new user in the database with transaction.
   * @param {Object} userData - An object containing user details.
   * @returns {Promise<Object>} - The newly created user record.
   */
  static async insertUser(userData) {
    const { username, email, password } = userData;
    let connection;

    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const query = `
        INSERT INTO users (username, email, password)
        VALUES (?, ?, ?)
      `;

      console.log(query);
      const [result] = await connection.execute(query, [username, email, password]);

      await connection.commit();
      return { id: result.insertId, username, email };
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Find a user by email.
   * @param {string} email - The email of the user to find.
   * @returns {Promise<Object|null>} - The user record or null if not found.
   */
  static async findByEmail(email) {
    let connection;
    try {
      connection = await db.getConnection();
      const query = `
        SELECT * FROM users WHERE email = ?
      `;

      const [rows] = await connection.execute(query, [email]);
      return rows.length ? rows[0] : null;
    } catch (error) {
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Find a user by ID.
   * @param {number} id - The ID of the user to find.
   * @returns {Promise<Object|null>} - The user record or null if not found.
   */
  static async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const query = `
        SELECT * FROM users WHERE id = ?
      `;

      const [rows] = await connection.execute(query, [id]);
      return rows.length ? rows[0] : null;
    } catch (error) {
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Update a user's details with transaction.
   * @param {number} id - The ID of the user to update.
   * @param {Object} updatedData - The fields to update.
   * @returns {Promise<void>}
   */
  static async updateUser(id, updatedData) {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const fields = Object.keys(updatedData)
        .map((field) => `${field} = ?`)
        .join(", ");
      const values = [...Object.values(updatedData), id];

      const query = `
        UPDATE users SET ${fields} WHERE id = ?
      `;

      await connection.execute(query, values);
      await connection.commit();
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Delete a user by ID with transaction.
   * @param {number} id - The ID of the user to delete.
   * @returns {Promise<void>}
   */
  static async deleteUser(id) {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const query = `
        DELETE FROM users WHERE id = ?
      `;

      await connection.execute(query, [id]);
      await connection.commit();
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }
}

module.exports = UserDAO;