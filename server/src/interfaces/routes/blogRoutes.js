const express = require("express");
const BlogController = require("../controllers/BlogController");
const { blogValidation } = require("../validations/blogValidation");
const validationMiddleware = require("../middlewares/validationMiddleware");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../../utils/upload");

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  upload,
  validationMiddleware(blogValidation),
  BlogController.createBlog
);
router.put(
  "/update/:id",
  authMiddleware,
  upload,
  validationMiddleware(blogValidation),
  BlogController.updateBlog
);
router.delete("/delete/:id", authMiddleware, BlogController.deleteBlog);
router.get("/", authMiddleware, BlogController.getAllBlogs);
router.get("/:id", authMiddleware, BlogController.getBlogById);

module.exports = router;
