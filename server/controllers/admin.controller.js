const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const Blog = require("../models/blog.model");
const Comment = require("../models/comment.model");

exports.adminLogin = async (req, res) => {
  try {
    //fetch email and password
    const { email, password } = req.body;

    //validate details
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email or password is required.",
      });
    }

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid login credentials",
      });
    }

    //generate a token
    const token = jwt.sign({ email: email }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    };

    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      success: true,
      data: email,
      message: "Admin is successfully logged in.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.adminLogout = async (req, res) => {
  try {
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    };

    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Admin is successfully logged out.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getAdminProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      data: req.admin.email,
      message: "Admin Profile Details fetched.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getBlogPosts = async (req, res) => {
  try {
    const blogs = await Blog.find({}).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      data: blogs,
      message: "Blogs data fetched.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getBlogComments = async (req, res) => {
  try {
    const comments = await Comment.find({}).sort({ createdAt: -1 }).populate("blog");

    return res.status(200).json({
      success: true,
      data: comments,
      message: "Comments data fetched.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    //find out the five recent blog posts
    const recentBlogPosts = await Blog.find()
      .sort({
        createdAt: -1,
      })
      .limit(5);

    const totalBlogs = await Blog.countDocuments();

    const totalComments = await Comment.countDocuments();

    const totalDraftedBlogs = await Blog.countDocuments({ isPublished: false });

    const dashboardData = {
      recentBlogPosts: recentBlogPosts,
      totalBlogs: totalBlogs,
      totalComments: totalComments,
      totalDraftedBlogs: totalDraftedBlogs,
    };

    return res.status(200).json({
      success: true,
      data: dashboardData,
      message: "Dashboard fetched successfully.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.deleteBlogComment = async (req, res) => {
  try {
    //find the comment
    const { id: commentId } = req.params;
    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(400).json({
        success: false,
        message: "Comment not added to this blog post.",
      });
    }

    await comment.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Comment deleted.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.approveComment = async (req, res) => {
  try {
    //find the comment
    const { id: commentId } = req.params;
    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(400).json({
        success: false,
        message: "Comment not added to this blog post.",
      });
    }

    comment.isApproved = true;
    await comment.save();

    return res.status(200).json({
      success: true,
      data: comment,
      message: "Comment approved",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.changeBlogStatus = async (req, res) => {
  try {
    const { id: blogId } = req.params;
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(400).json({
        success: false,
        message: "No Blog found.",
      });
    }

    blog.isPublished = !blog.isPublished;
    await blog.save();

    return res.status(200).json({
      success: true,
      message: "Blog status updated successfully.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
