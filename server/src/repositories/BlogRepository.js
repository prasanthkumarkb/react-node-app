const BlogDAO = require("../dao/BlogDAO");
const logger = require("../utils/logger");

class BlogRepository {
  async getAllBlogs(page, search, filter) {
    try {
      const allBlogs = await BlogDAO.getAll(page, search, filter);
      logger.info("all blogs fetched from database", allBlogs);
      return allBlogs;
    } catch (error) {
      logger.error("Failed to fetcg blog from database", {
        error: error.message,
      });
      throw new Error("Database operation failed " + error.message);
    }
  }
  async createBlog(blog) {
    try {
      console.log(blog);
      const newBlog = await BlogDAO.insertBlog(blog);
      logger.info("Blog created in database", {
        Id: newBlog.id,
        title: newBlog.title,
      });
      return newBlog.id;
    } catch (error) {
      logger.error("Failed to create blog in database", {
        error: error.message,
      });
      throw new Error("Database operation failed");
    }
  }

  async findBlogByTitle(title) {
    try {
      const blog = await BlogDAO.findByTitle(title);

      if (blog) logger.info("Blog found in database", { title });
      else logger.warn("Blog not found in database", { title });
      return blog;
    } catch (error) {
      logger.error("Failed to query user in database", {
        error: error.message,
      });
      throw new Error("Database query failed");
    }
  }

  async findBlogById(id) {
    try {
      const blog = await BlogDAO.findById(id);
      if (blog) logger.info("Blog found by id", { id });
      else logger.warn("Blog not found by id", { id });
      return blog;
    } catch (error) {
      logger.error("Failed to query blog by id", { error: error.message });
      throw new Error("Database query failed");
    }
  }

  async updateBlog(id, updatedData) {
    try {
      const updatedBlog = await BlogDAO.updateBlog(id, updatedData);
      logger.info("Blog updated in database", { id });
      return updatedBlog;
    } catch (error) {
      logger.error("Failed to update blog in database", {
        error: error.message,
      });
      throw new Error("Database operation failed");
    }
  }

  async deleteBlog(id) {
    try {
      await BlogDAO.deleteBlog(id);
      logger.info("Blog deleted from database", { id });
      return true;
    } catch (error) {
      logger.error("Failed to delete blog in database", {
        error: error.message,
      });
      throw new Error("Database operation failed");
    }
  }
}

module.exports = new BlogRepository();
