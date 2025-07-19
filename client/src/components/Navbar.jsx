import React from 'react';
import { assets } from "../assets/assets";
import { useNavigate,Link } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="py-5 px-6 sm:px-20 xl:px-32">
      <nav className="flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <img
            src={assets.logo}
            alt="QuickBlog Logo"
            className="w-32 sm:w-44 cursor-pointer hover:opacity-80 transition-opacity duration-200"
          />
        </Link>

        {/* Login Button */}
        <button
          onClick={() => navigate("/admin")}
          className="flex items-center gap-2 rounded-full text-sm font-medium bg-indigo-600 text-white px-6 sm:px-10 py-2.5 hover:bg-indigo-700 transition-colors duration-200"
        >
          Login
          <img src={assets.arrow} className="w-3" alt="arrow" />
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
