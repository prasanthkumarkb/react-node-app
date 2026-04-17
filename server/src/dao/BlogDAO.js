const db = require("../config/db");
const Blog = require("../entities/Blog");

class BlogDAO {
  /**
   * Get all blogs with pagination, search, and filter.
   * @param {number} page - The page number for pagination.
   * @param {string} search - The search term for blog titles.
   * @param {string} filter - The status filter (all, draft, published).
   * @returns {Promise<Object>} - Blogs with pagination info.
   */
  static async getAll(page, search, filter) {
    let connection;

    try {
      connection = await db.getConnection();
      const limit = 10;
      const offset = Number((page - 1) * limit);
      let whereClause = "WHERE 1=1";
      let params = [];

      console.log("Input params:", { page, search, filter });

      if (search) {
        whereClause += " AND title LIKE ?";
        params.push(`%${search}%`);
      }
      if (filter !== "all") {
        whereClause += " AND status = ?";
        params.push(filter);
      }

      const countQuery = `SELECT COUNT(*) as total FROM blogs ${whereClause} ORDER BY id DESC`;
      const dataQuery = `SELECT * FROM blogs ${whereClause} ORDER BY id DESC LIMIT ${connection.escape(
        limit
      )} OFFSET ${connection.escape(offset)}`;
      console.log("countQuery:", countQuery);
      console.log("countQuery params:", params);

      const [countResult] = await connection.execute(countQuery, params);
      const totalItems = countResult[0].total;
      const totalPages = Math.ceil(totalItems / limit);

      console.log("dataQuery:", dataQuery);
      const [results] = await connection.query(dataQuery, params);
      console.log("Results:", results);

      const blogs = results.map(
        (blog) =>
          new Blog(
            blog.id,
            blog.title,
            blog.content,
            blog.status,
            blog.image,
            blog.created_at
          )
      );
      return {
        blogs,
        totalPages,
        currentPage: page,
      };
    } catch (error) {
      console.log("Error in getAll:", error.message);
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Find a blog by ID.
   * @param {number} id - The ID of the blog to find.
   * @returns {Promise<Object|null>} - The blog record or null if not found.
   */
  static async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const query = `
        SELECT * FROM blogs WHERE id = ?
      `;

      const [rows] = await connection.execute(query, [id]);
      if (!rows.length) return null;
      const blog = rows[0];
      return new Blog(
        blog.id,
        blog.title,
        blog.content,
        blog.status,
        blog.image,
        blog.created_at
      );
    } catch (error) {
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Find a blog by Title.
   * @param {string} title - The title of the blog to find.
   * @returns {Promise<Object|null>} - The blog record or null if not found.
   */
  static async findByTitle(title) {
    let connection;
    try {
      connection = await db.getConnection();
      const query = `
        SELECT * FROM blogs WHERE title = ?
      `;

      const [rows] = await connection.execute(query, [title]);
      if (!rows.length) return null;
      const blog = rows[0];
      return new Blog(
        blog.id,
        blog.title,
        blog.content,
        blog.status,
        blog.image,
        blog.created_at
      );
    } catch (error) {
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Create a new blog in the database with transaction.
   * @param {Object} blogData - An object containing blog details.
   * @returns {Promise<Object>} - The newly created blog record.
   */
  static async insertBlog(blogData) {
    const { title, content, status = "draft", image = null } = blogData; // Provide defaults
    let connection;

    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const query = `
        INSERT INTO blogs (title, content, status, image)
        VALUES (?, ?, ?, ?)
      `;

      // Ensure all values are defined
      if (!title || !content) {
        throw new Error("Title and content are required");
      }

      const [result] = await connection.execute(query, [
        title,
        content,
        status,
        image,
      ]);

      await connection.commit();
      return new Blog(
        result.insertId,
        title,
        content,
        status,
        image,
        new Date()
      );
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Update a blog's details with transaction.
   * @param {number} id - The ID of the blog to update.
   * @param {Object} updatedData - The fields to update.
   * @returns {Promise<Object>} - The updated blog record.
   */
  static async updateBlog(id, updatedData) {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const fields = [];
      const values = [];

      if (updatedData.title) {
        fields.push("title = ?");
        values.push(updatedData.title);
      }
      if (updatedData.content) {
        fields.push("content = ?");
        values.push(updatedData.content);
      }
      if (updatedData.status) {
        fields.push("status = ?");
        values.push(updatedData.status);
      }
      if (updatedData.image) {
        fields.push("image = ?");
        values.push(updatedData.image);
      }

      if (fields.length === 0) {
        throw new Error("No fields to update");
      }

      const query = `
        UPDATE blogs SET ${fields.join(", ")} WHERE id = ?
      `;
      values.push(id);

      await connection.execute(query, values);
      await connection.commit();

      // Fetch the updated blog
      const updatedBlog = await this.findById(id);
      return updatedBlog;
    } catch (error) {
      if (connection) await connection.rollback();
      throw error;
    } finally {
      if (connection) connection.release();
    }
  }

  /**
   * Delete a blog by ID with transaction.
   * @param {number} id - The ID of the blog to delete.
   * @returns {Promise<void>}
   */
  static async deleteBlog(id) {
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      const query = `
        DELETE FROM blogs WHERE id = ?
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

module.exports = BlogDAO;
