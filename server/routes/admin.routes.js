const express = require("express");
const router = express.Router();

const {
  adminLogin,
  adminLogout,
  getAdminProfile,
  getBlogPosts,
  getBlogComments,
  getDashboard,
  deleteBlogComment,
  approveComment,
  changeBlogStatus,
} = require("../controllers/admin.controller");

const { isAuthenticated } = require("../middleware/auth.middleware");

router.post("/login", adminLogin);

router.get("/logout", isAuthenticated, adminLogout);

router.get("/profile", isAuthenticated, getAdminProfile);

router.get("/blogs", isAuthenticated, getBlogPosts);

router.get("/comments", isAuthenticated, getBlogComments);

router.get("/dashboard", isAuthenticated, getDashboard);

router.delete("/comment/:id", isAuthenticated, deleteBlogComment);

router.get("/approve-comment/:id", isAuthenticated, approveComment);

router.get("/update-status/:id", isAuthenticated, changeBlogStatus);

module.exports = router;
