class Blog {
  constructor(id, title, content, status, image, created_at) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.status = status;
    this.image = image;
    this.created_at = created_at;
  }
}

module.exports = Blog;
