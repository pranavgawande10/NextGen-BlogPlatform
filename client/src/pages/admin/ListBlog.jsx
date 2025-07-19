import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'
import axios from "axios"
import { toast } from "react-hot-toast";
import Moment from "moment";
import Swal from 'sweetalert2';


const ListBlog = () => {
  const { blogs, setBlogs, URI } = useContext(AppContext);
  const [dashboardData, setDashboardData] = useState(null);

  const fetchLatestBlogs = async () => {
    try {
      const { data } = await axios.get(`${URI}/api/auth/admin/blogs`, { withCredentials: true });
      if (data.success) setBlogs(data.data);
    } catch (err) {
      console.error(err.response?.data?.message || "Failed to fetch blogs.");
    }
  };

  const fetchDashboardDetails = async () => {
    try {
      const { data } = await axios.get(`${URI}/api/auth/admin/dashboard`, { withCredentials: true });
      if (data.success) setDashboardData(data.data);
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  };


  const changeBlogStatus = async (id) => {
    const result = await Swal.fire({
      title: 'Change blog status?',
      text: 'This will update the publish status of the blog.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3b82f6', // blue
      cancelButtonColor: '#6b7280',  // gray
      confirmButtonText: 'Yes, change it!',
    });

    if (!result.isConfirmed) return;

    try {
      const { data } = await axios.get(`${URI}/api/auth/admin/update-status/${id}`, {
        withCredentials: true,
      });

      if (data.success) {
        toast.success(data.message);
        await fetchDashboardDetails();
        await fetchLatestBlogs();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Status update failed.");
    }
  };


  const deleteBlogList = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This action will delete the blog permanently!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (!result.isConfirmed) return;

    try {
      const { data } = await axios.delete(`${URI}/api/blogs/${id}`, { withCredentials: true });
      if (data.success) {
        toast.success(data.message);
        await fetchDashboardDetails();
        await fetchLatestBlogs();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Deletion failed.");
    }
  };


  useEffect(() => {
    fetchDashboardDetails();
    fetchLatestBlogs();
  }, [])

  return (
    <div className="mt-10 max-w-6xl mx-auto px-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <img
          src={assets.dashboard_icon_4}
          alt="Latest Blogs Icon"
          className="w-7 h-7"
        />
        <h3 className="text-2xl font-semibold text-gray-900">Latest Blogs</h3>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-lg shadow-lg bg-white border border-gray-200">
        <table className="min-w-full text-left text-gray-700">
          <thead className="bg-gray-50">
            <tr>
              {['#', 'Title', 'Date', 'Status', 'Actions'].map((heading) => (
                <th
                  key={heading}
                  className="px-6 py-4 text-sm font-semibold tracking-wide text-gray-600 uppercase"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {blogs.map((blog, index) => (
              <tr
                key={blog._id}
                className="hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="px-6 py-4 font-medium text-gray-600 whitespace-nowrap">
                  {index + 1}
                </td>
                <td className="px-6 py-4 font-semibold text-gray-800 max-w-xs truncate" title={blog.title}>
                  {blog.title}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {Moment(blogs.createdAt).format('MMMM Do, YYYY')}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold 
                    ${blog.isPublished ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                  >
                    {blog.isPublished ? 'Published' : 'Unpublished'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => changeBlogStatus(blog._id)}
                      className={`text-sm px-4 py-2 rounded-md border font-semibold
                        transition duration-200 
                        ${blog.isPublished
                          ? 'border-green-600 text-green-700 hover:bg-green-600 hover:text-white'
                          : 'border-yellow-600 text-yellow-700 hover:bg-yellow-600 hover:text-white'
                        }`}
                    >
                      {blog.isPublished ? 'Unpublish' : 'Publish'}
                    </button>

                    <button
                      onClick={() => deleteBlogList(blog._id)}
                      title="Delete Blog"
                      className="w-10 h-10 flex items-center justify-center rounded-md
                        text-red-600 hover:text-red-800 hover:bg-red-100 transition duration-200"
                    >
                      <img
                        src={assets.cross_icon}
                        alt="Delete"
                        className="w-5 h-5"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Handle no blogs case */}
            {blogs.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-400 italic">
                  No blogs available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListBlog
