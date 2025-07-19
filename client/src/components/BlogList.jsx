import React, { useState } from 'react';
import { blogCategories } from "../assets/assets";
import { motion } from "framer-motion";
import BlogCard from './BlogCard';

const BlogList = () => {
  const [menu, setMenu] = useState('All');

  return (
    <div>
      {/* Category Buttons */}
      <div className='flex flex-wrap justify-center gap-4 sm:gap-6 my-10 relative'>
        {blogCategories.map((category, index) => {
          const isActive = menu === category;
          return (
            <button
              key={index}
              onClick={() => setMenu(category)}
              className="relative px-5 py-2 text-sm font-medium rounded-full overflow-hidden"
            >
              {/* Animated Background for Active */}
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-indigo-500 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <span className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-white' : 'text-gray-600'}`}>
                {category}
              </span>
            </button>
          );
        })}
      </div>

      {/* Blog Cards */}
      <BlogCard menu={menu} />
    </div>
  );
};

export default BlogList;
