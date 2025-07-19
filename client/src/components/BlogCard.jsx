import React, { useContext, useEffect } from 'react';
import axios from 'axios';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BlogCard = ({ menu }) => {
  const { setBlogs, blogs, URI } = useContext(AppContext);
  const navigate = useNavigate();

  const fetchBlogLists = async () => {
    try {
      const { data } = await axios.get(`${URI}/api/blogs`);
      if (data.success) setBlogs(data.data);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    }
  };

  const fetchBlogListsByCategory = async () => {
    try {
      const { data } = await axios.get(`${URI}/api/blogs/filter`, {
        params: { category: menu }
      });
      if (data.success) setBlogs(data.data);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    if (menu === 'All') {
      fetchBlogLists();
    } else {
      fetchBlogListsByCategory();
    }
  }, [menu]);

  // Prevent rendering if blogs is not an array
  if (!Array.isArray(blogs)) return null;

  return (
    <section className="relative z-10 px-6 sm:px-12 pt-16 pb-20">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog, index) => (
          <motion.div
            key={blog._id}
            onClick={() => navigate(`/blog/${blog._id}`)}
            className="relative z-20 pointer-events-auto group cursor-pointer bg-white rounded-2xl border border-gray-100 overflow-visible transition-all duration-300 hover:shadow-2xl hover:border-indigo-100"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4, ease: 'easeOut' }}
            whileHover={{ scale: 1.04 }}
          >
            {/* Blog Image */}
            <div className="overflow-hidden rounded-t-2xl">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105 group-hover:brightness-90"
              />
            </div>

            {/* Blog Content */}
            <div className="p-5">
              <span className="inline-block mb-3 bg-indigo-100 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full group-hover:bg-indigo-200 transition">
                {blog.category}
              </span>

              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2 mb-2">
                {blog.title}
              </h3>

              <p
                className="text-sm text-gray-600 line-clamp-3"
                dangerouslySetInnerHTML={{
                  __html: blog.description.slice(0, 100) + '...'
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BlogCard;
