const BlogRepository = require("../../repositories/BlogRepository");

class GetBlogByIdUseCase {
  async execute(id) {
    if (!id) throw new Error("Blog id is required");
    const blog = await BlogRepository.findBlogById(id);
    if (!blog) throw new Error("Blog not found");
    return blog;
  }
}

module.exports = new GetBlogByIdUseCase();
