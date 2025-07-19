import React from 'react';
import { assets, footer_data } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="bg-gray-50 mt-20 text-gray-700 py-16 px-6 sm:px-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Left Section: Logo + Description */}
        <div className="md:w-1/3 space-y-6">
          <img src={assets.logo} alt="QuickBlog Logo" className="w-36" />
          <p className="text-sm leading-relaxed text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. At id deleniti facere sit mollitia qui unde quod,
            officia quae fugiat non fuga modi repellat vel doloremque aliquid molestias, assumenda labore.
          </p>
        </div>

        {/* Right Section: Footer Data */}
        <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 gap-10">
          {footer_data.map(({ title, links }, index) => (
            <div key={index} className="text-sm">
              <h4 className="mb-4 text-indigo-600 font-semibold tracking-wide text-lg">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="hover:text-indigo-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-gray-300 my-10" />

      <p className="text-center text-xs text-gray-500 tracking-wider select-none">
        &copy; 2025 QuickBlog GreatStack - All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
