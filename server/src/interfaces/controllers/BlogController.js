const CreateBlogUseCase = require("../../usecases/blog/CreateBlogUseCase");
const GetAllBlogUseCase = require("../../usecases/blog/GetAllBlogsUseCase");
const UpdateBlogUseCase = require("../../usecases/blog/UpdateBlogUseCase");
const DeleteBlogUseCase = require("../../usecases/blog/DeleteBlogUseCase");
const GetBlogByIdUseCase = require("../../usecases/blog/GetBlogByIdUseCase");
const {
  errorResponse,
  successResponse,
} = require("../../utils/responseHelper");
const logger = require("../../utils/logger");

class BlogController {
  async createBlog(req, res) {
    try {
      const { title, content, status } = req.body;
      const image = req.file ? `/uploads/${req.file.filename}` : null;
      const blog = { title, content, status, image };
      const blogId = await CreateBlogUseCase.execute(blog);
      logger.info("New Blog created", { blogId, title: req.body.title });
      return successResponse(res, "Blog created successfully", { blogId }, 201);
    } catch (error) {
      logger.error("Blog creation failed", {
        error: error.message,
      });
      return errorResponse(res, error.message);
    }
  }
  async getAllBlogs(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const search = req.query.search || "";
      const filter = req.query.filter || "all";
      const blogs = await GetAllBlogUseCase.execute(page, search, filter);
      console.log(blogs);
      logger.info("All blogs", { blogs });
      return successResponse(res, "Blog fetched successfully", blogs, 201);
    } catch (error) {
      logger.error("Blog fetched failed", {
        error: error.message,
      });
      return errorResponse(res, error.message);
    }
  }

  async updateBlog(req, res) {
    try {
      const id = parseInt(req.params.id);
      const { title, content, status } = req.body;
      const image = req.file ? `/uploads/${req.file.filename}` : undefined;
      const updatedData = {};
      if (title !== undefined) updatedData.title = title;
      if (content !== undefined) updatedData.content = content;
      if (status !== undefined) updatedData.status = status;
      if (image !== undefined) updatedData.image = image;

      const updatedBlog = await UpdateBlogUseCase.execute(id, updatedData);
      logger.info("Blog updated", { id });
      return successResponse(
        res,
        "Blog updated successfully",
        updatedBlog,
        200
      );
    } catch (error) {
      logger.error("Blog update failed", { error: error.message });
      return errorResponse(res, error.message);
    }
  }

  async deleteBlog(req, res) {
    try {
      const id = parseInt(req.params.id);
      await DeleteBlogUseCase.execute(id);
      logger.info("Blog deleted", { id });
      return successResponse(res, "Blog deleted successfully", null, 200);
    } catch (error) {
      logger.error("Blog delete failed", { error: error.message });
      return errorResponse(res, error.message);
    }
  }

  async getBlogById(req, res) {
    try {
      const id = parseInt(req.params.id);
      const blog = await GetBlogByIdUseCase.execute(id);
      return successResponse(res, "Blog fetched successfully", blog, 200);
    } catch (error) {
      logger.error("Get blog by id failed", { error: error.message });
      return errorResponse(res, error.message);
    }
  }
}

module.exports = new BlogController();
