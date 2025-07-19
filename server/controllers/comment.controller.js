const Comment = require("../models/comment.model");
const Blog = require("../models/blog.model");

exports.addComment = async (req, res) => {
  try {
    //find the blog post
    const { id: blogId } = req.params;
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(400).json({
        success: false,
        message: "No Blog found with the provided id.",
      });
    }

    //fetch the comment details
    const { name, content } = req.body;
    if (!name || !content) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const comment = await Comment.create({
      blog: blog._id,
      name: name,
      content: content,
    });

    return res.status(201).json({
      success: true,
      data: comment,
      message: "New Comment added.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.viewComments = async (req, res) => {
  try {
    const { id: blogId } = req.params;
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(400).json({
        success: false,
        message: "No Blog found with the provided id.",
      });
    }
    const comments = await Comment.find({
      blog: blog._id,
      isApproved: false,
    }).sort({ createdAt: -1 }).populate("blog");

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

