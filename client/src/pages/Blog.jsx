import React, { useContext, useEffect, useState } from 'react'
import Navbar from "../components/Navbar.jsx"
import { useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext.jsx'
import axios from 'axios'
import Moment from "moment"
import toast from 'react-hot-toast'
import Footer from "../components/Footer.jsx"
import Loader from '../components/Loader.jsx'

const Blog = () => {

  const { id } = useParams();

  const { blogs, setBlogs, URI } = useContext(AppContext);

  const [name, setName] = useState('');

  const [content, setContent] = useState('')

  const [comments, setComments] = useState([]);

  const fetchBlogDetails = async () => {
    try {

      const { data } = await axios.get(`${URI}/api/blogs/${id}`);

      console.log(data);

      if (data.success) {
        setBlogs(data.data);
      }

    } catch (err) {
      console.log(err.response.data.message);
    }
  }

  const fetchCommentDetails = async () => {
    try {

      const { data } = await axios.get(`${URI}/api/comments/${id}`);

      console.log(data);

      if (data.success) {
        setComments(data.data);
      }

    } catch (err) {
      console.log(err.response.data.message);
    }
  }

  const addComment = async (ev) => {
    try {
      ev.preventDefault();

      const { data } = await axios.post(`${URI}/api/comments/${id}`, { name, content }, {
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (data.success) {
        toast.success(data.message);
        setName('');
        setContent('');
        fetchCommentDetails();
      }

    } catch (err) {
      toast.error(err.response.data.message)
    }
  };



  useEffect(() => {
    fetchBlogDetails();
    fetchCommentDetails();
  }, [id]);


  return blogs ? (
    <div className='relative'>
      <img
        src={assets.gradientBackground}
        alt="Gradient Background"
        className="fixed top-0 left-0 w-full h-full object-cover opacity-30 -z-10"
      />
      <Navbar />
      <div className="text-center mt-24 text-gray-700 px-4">
        {/* Publish Date */}
        <p className="text-indigo-500 text-sm sm:text-base font-medium mb-4">
          Published on {Moment(blogs.createdAt).format('MMMM Do, YYYY')}
        </p>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl font-bold max-w-3xl mx-auto text-gray-800 leading-tight tracking-tight">
          {blogs.title}
        </h1>

        {/* Subtitle */}
        <h2 className="my-4 sm:my-6 max-w-xl mx-auto text-base sm:text-lg text-gray-500 font-medium italic truncate">
          {blogs.subTitle}
        </h2>

        {/* Author Tag */}
        <p className="inline-block py-1.5 px-5 rounded-full border border-indigo-200 bg-indigo-50 text-sm font-semibold text-indigo-600 shadow-sm hover:shadow-md transition">
          By Micheal Brown
        </p>
      </div>

      <div className='mx-5 max-w-5xl md:mx-auto my-10 mt-6'>
        <img src={blogs.image} alt="" className='rounded-3xl mb-5' />

        <div className='rich-text max-w-3xl mx-auto' dangerouslySetInnerHTML={{ __html: blogs.description }}>
        </div>

        {/* Comments Section  */}

        <section className="mt-16 mb-20 max-w-3xl mx-auto px-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Comments ({comments.length})
          </h3>

          <div className="flex flex-col gap-5">
            {comments.map((comment) => (
              <div
                key={comment._id}
                className="relative border border-gray-200 bg-gray-50 p-5 rounded-xl text-gray-700 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-2">
                  <img src={assets.user_icon} alt="User" className="w-6 h-6" />
                  <p className="font-medium">{comment.name}</p>
                </div>

                <p className="text-sm pl-9 leading-relaxed">{comment.content}</p>

                <span className="absolute right-4 bottom-3 text-xs text-gray-400">
                  {Moment(comment.createdAt).fromNow()}
                </span>
              </div>
            ))}
          </div>
        </section>


        {/* Comment Box */}
        <form
          onSubmit={addComment}
          className="mt-16 max-w-2xl mx-auto bg-white shadow-md rounded-xl p-6 border border-gray-200"
        >
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-5">
            Add Your Comment
          </h2>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              value={name}
              onChange={(ev) => setName(ev.target.value)}
              placeholder="Your name"
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />

            <textarea
              name="content"
              value={content}
              onChange={(ev) => setContent(ev.target.value)}
              placeholder="Write your comment..."
              rows={6}
              required
              className="px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            ></textarea>

            <button
              type="submit"
              className="self-start bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full font-medium transition shadow"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      {/* Social Media Icons */}
      <div className="my-24 max-w-3xl mx-auto px-4">
        <p className="text-lg font-semibold text-gray-700 mb-4">
          Share this article on social media
        </p>

        <div className="flex gap-6">
          <a href="#" aria-label="Share on Facebook">
            <img
              src={assets.facebook_icon}
              width={40}
              alt="Facebook"
              className="hover:scale-110 transition-transform duration-200"
            />
          </a>

          <a href="#" aria-label="Share on Twitter">
            <img
              src={assets.twitter_icon}
              width={40}
              alt="Twitter"
              className="hover:scale-110 transition-transform duration-200"
            />
          </a>

          <a href="#" aria-label="Share on Google+">
            <img
              src={assets.googleplus_icon}
              width={40}
              alt="Google Plus"
              className="hover:scale-110 transition-transform duration-200"
            />
          </a>
        </div>
      </div>

      <Footer />
    </div>
  ) : <Loader />
}

export default Blog
