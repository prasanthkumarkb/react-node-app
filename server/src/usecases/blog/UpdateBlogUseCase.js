const BlogRepository = require("../../repositories/BlogRepository");

class UpdateBlogUseCase {
  async execute(id, updatedData) {
    if (!id) throw new Error("Blog id is required");
    // basic validation
    if (!updatedData || Object.keys(updatedData).length === 0) {
      throw new Error("No data provided for update");
    }

    const updatedBlog = await BlogRepository.updateBlog(id, updatedData);
    return updatedBlog;
  }
}

module.exports = new UpdateBlogUseCase();
