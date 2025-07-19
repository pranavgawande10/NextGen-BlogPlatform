import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AppContext } from '../../context/AppContext.jsx';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

// Spinner Component
const Spinner = () => (
  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
);

const categories = ["Technology", "Startup", "Lifestyle", "Finance"];

const AddBlog = () => {
  const { URI } = useContext(AppContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (!image) return setPreview(null);
    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const axiosConfig = {
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !category.trim() || !image) {
      toast.error('Please fill all required fields and select an image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('subTitle', subTitle);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('image', image);
    formData.append('isPublished', isPublished);

    setLoading(true);
    try {
      const { data } = await axios.post(`${URI}/api/blogs/add`, formData, {
        ...axiosConfig,
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (data.success) {
        toast.success(data.message || 'Blog added successfully!');
        navigate('/admin');
      } else {
        toast.error(data.message || 'Failed to add blog');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const generateDescription = async () => {
    if (!title && !category) {
      toast.error("Please provide a title or category.");
      return;
    }

    setAiLoading(true);
    try {
      const response = await axios.post(
        `${URI}/api/openai/generate-description`,
        { title, category },
        axiosConfig
      );

      if (response.data.success) {
        setDescription(response.data.data);
        toast.success("AI description generated!");
      } else {
        toast.error(response.data.message || "Failed to generate content.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow border border-gray-200 mt-5 font-sans">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 text-center">Add New Blog</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Image Upload */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Blog Image <span className="text-red-600">*</span>
          </label>

          <label
            htmlFor="image"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md cursor-pointer bg-purple-500 text-white text-sm font-medium shadow hover:bg-purple-600 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15m0-3-3-3m0 0-3 3m3-3V15" />
            </svg>

            Upload
            <input id="image" type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="hidden" required={!image} />
          </label>

          {/* Image Preview */}
          {preview && (
            <div className="mt-3 relative rounded overflow-hidden border border-gray-200 shadow-sm group">
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setPreview(null);
                }}
                className="absolute top-2 right-2 z-10 bg-black/10 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-black/70 transition-all duration-300"
                title="Remove Image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <img
                src={preview}
                alt="Preview"
                className="w-full h-44 object-cover transition-transform duration-300 transform hover:scale-105 hover:brightness-110"
              />
            </div>
          )}
        </div>

        {/* Title, Subtitle, Category */}
        <div className="flex flex-col md:flex-row gap-4">
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title *"
            required
            className="flex-1 p-2 border border-gray-300 rounded text-sm"
          />
          <input
            id="subTitle"
            value={subTitle}
            onChange={(e) => setSubTitle(e.target.value)}
            placeholder="Subtitle"
            className="flex-1 p-2 border border-gray-300 rounded text-sm"
          />
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="flex-1 p-2 border border-gray-300 rounded text-sm"
          >
            <option value="">Category *</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Description & AI Generate */}
        <div className="relative">
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            placeholder="Blog content *"
            required
            className="w-full p-3 pr-32 border border-gray-300 rounded text-sm resize-none"
          />
          <button
            type="button"
            onClick={generateDescription}
            disabled={aiLoading}
            className={`absolute top-2 right-2 px-3 py-1.5 text-xs text-white font-medium rounded transition ${
              aiLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-purple-500 hover:bg-purple-600'
            }`}
          >
            {aiLoading ? <Spinner /> : "AI Generate"}
          </button>
        </div>

        {/* Publish Checkbox */}
        <div className="flex items-center gap-2">
          <input
            id="publish"
            type="checkbox"
            checked={isPublished}
            onChange={() => setIsPublished(!isPublished)}
            className="h-4 w-4 text-purple-600 border-gray-300 rounded"
          />
          <label htmlFor="publish" className="text-sm text-gray-700">Publish Now</label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white font-semibold transition ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-purple-500 hover:bg-purple-600'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <Spinner />
              Adding Blog...
            </div>
          ) : (
            'Add Blog'
          )}
        </button>
      </form>
    </div>
  );
};

export default AddBlog;
