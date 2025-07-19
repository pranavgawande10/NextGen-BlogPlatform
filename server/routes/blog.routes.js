const express = require("express");
const router = express.Router();
const upload = require("../utils/multer");

const {
  addBlog,
  getBlogs,
  viewBlog,
  filterByCategory,
  deleteBlog,
} = require("../controllers/blog.controller");

const { isAuthenticated } = require("../middleware/auth.middleware");

router.post("/add", upload.single("image"), isAuthenticated, addBlog);

router.get("/", getBlogs);

router.get("/filter", filterByCategory);
router.get("/:id", viewBlog);
router.delete("/:id", isAuthenticated, deleteBlog);

module.exports = router;
