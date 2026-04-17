const Blog = require("../../entities/Blog");
const BlogRepository = require("../../repositories/BlogRepository");
class CreateBlogUseCase {
  async execute(data) {
    const { title, content, status, image } = data;
    const existingBlog = await BlogRepository.findBlogByTitle(title);
    if (existingBlog) throw new Error("Title already in use.");
    const blog = new Blog(null, title, content, status, image, null);
    return BlogRepository.createBlog(blog);
  }
}

module.exports = new CreateBlogUseCase();
