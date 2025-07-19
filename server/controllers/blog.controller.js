const Blog = require("../models/blog.model");
const Comment = require("../models/comment.model");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");

//only admins can add this blog
exports.addBlog = async (req, res) => {
  try {
    //fetch the blog details
    const { title, subTitle, description, category } = req.body;

    //validate the details
    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const image = req.file?.path;

    if (!image) {
      return res.status(400).json({
        success: false,
        message: "Image for blog post is required.",
      });
    }

    //upload image to cloudinary
    const cloudinaryResponse = await cloudinary.uploader.upload(image, {
      folder: "quick-blogs/posts",
    });

    fs.unlinkSync(image);

    //create an entry into db
    const newBlog = await Blog.create({
      title: title,
      subTitle: subTitle,
      description: description,
      category: category,
      image: cloudinaryResponse.secure_url,
    });

    return res.status(201).json({
      success: true,
      data: newBlog,
      message: "Blog added successfully.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).sort({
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

exports.viewBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(400).json({
        success: false,
        message: "No Blog found with the provided id.",
      });
    }

    return res.status(200).json({
      success: true,
      data: blog,
      message: "Blog data fetched.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.filterByCategory = async (req, res) => {
  try {
    const { category } = req.query;
    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required for filteration.",
      });
    }

    const blogs = await Blog.find({ category: category, isPublished: true });

    return res.status(200).json({
      success: true,
      data: blogs,
      message: "Blog data fetched.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

//only admins can delete blog
exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(400).json({
        success: false,
        message: "No Blog found with the provided id.",
      });
    }

    await blog.deleteOne();

    //delete the associated comment
    await Comment.deleteMany({ blog: blog._id });

    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


