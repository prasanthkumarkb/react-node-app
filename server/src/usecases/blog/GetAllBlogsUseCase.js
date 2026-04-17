const Blog = require("../../entities/Blog");
const BlogRepository = require("../../repositories/BlogRepository");
class GetAllBlogUseCase {
  async execute(page, search, filter) {
    const allBlogs = await BlogRepository.getAllBlogs(page, search, filter);
    return allBlogs;
  }
}

module.exports = new GetAllBlogUseCase();
