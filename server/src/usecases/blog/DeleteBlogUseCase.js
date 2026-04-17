const BlogRepository = require("../../repositories/BlogRepository");

class DeleteBlogUseCase {
  async execute(id) {
    if (!id) throw new Error("Blog id is required");
    await BlogRepository.deleteBlog(id);
    return true;
  }
}

module.exports = new DeleteBlogUseCase();
