import React, { useState } from 'react';
import axios from "axios";
import { toast } from "react-hot-toast";

const NewsLetter = () => {

  const [email, setEmail] = useState('');

  const URI = import.meta.env.VITE_BACKEND_URI;

  const submitHandler = async (ev) => {
    try {

      ev.preventDefault();

      const { data } = await axios.post(URI + "/api/message/send", { email }, {
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (data.success) {
        toast.success(data.message);
        setEmail('');
      }

    } catch (err) {
      toast.error(err.response.data.message)
    }
  }

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white py-16 px-6 sm:px-12 text-center rounded-2xl shadow-md max-w-3xl mx-auto my-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
        Never Miss a Blog!
      </h1>
      <p className="text-gray-600 text-sm sm:text-base mb-8 max-w-md mx-auto">
        Subscribe to get the latest blogs, new tech updates, and exclusive news.
      </p>

      <form onSubmit={submitHandler} className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
          className="w-full sm:w-auto px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
          required
        />
        <button
          type="submit"
          className="px-6 py-3 bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-indigo-700 transition duration-300"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
