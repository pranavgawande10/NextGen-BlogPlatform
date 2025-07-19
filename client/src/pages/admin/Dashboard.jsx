import React, { useContext, useEffect, useState } from 'react';
import axios from "axios";
import { AppContext } from "../../context/AppContext.jsx";
import { assets } from "../../assets/assets.js";
import { toast } from "react-hot-toast";
import Moment from "moment"
import Swal from 'sweetalert2';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const { URI, setBlogs, blogs } = useContext(AppContext);

  // Fetch dashboard metrics
  const fetchDashboardDetails = async () => {
    try {
      const { data } = await axios.get(`${URI}/api/auth/admin/dashboard`, { withCredentials: true });
      if (data.success) setDashboardData(data.data);
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  };

  // Fetch latest blogs
  const fetchLatestBlogs = async () => {
    try {
      const { data } = await axios.get(`${URI}/api/auth/admin/blogs`, { withCredentials: true });
      if (data.success) setBlogs(data.data);
    } catch (err) {
      console.error(err.response?.data?.message || "Failed to fetch blogs.");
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


  // Delete blog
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
  }, []);

  const dashboardItems = [
    {
      label: 'Total Blogs',
      value: dashboardData?.totalBlogs ?? 0,
      icon: assets.dashboard_icon_1,
    },
    {
      label: 'Comments',
      value: dashboardData?.totalComments ?? 0,
      icon: assets.dashboard_icon_2,
    },
    {
      label: 'Drafted Blogs',
      value: dashboardData?.totalDraftedBlogs ?? 0,
      icon: assets.dashboard_icon_3,
    },
  ];

  return (
    <div className="w-full px-4 py-6 md:px-8">
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">Dashboard Overview</h2>

      {!dashboardData ? (
        <p className="text-gray-500">Loading dashboard data...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {dashboardItems.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 flex items-center gap-5 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              <div className="bg-blue-100 p-3 rounded-full">
                <img src={item.icon} alt={`${item.label} icon`} className="w-8 h-8" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800">{item.value}</p>
                <p className="text-gray-500 text-sm">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Latest Blogs Table */}
      <div className="mt-10">
        <div className="flex items-center gap-3 mb-4">
          <img src={assets.dashboard_icon_4} alt="Latest Blogs Icon" className="w-6 h-6" />
          <h3 className="text-xl font-semibold text-gray-800">Latest Blogs</h3>
        </div>

        <div className="overflow-x-auto rounded-lg shadow-md bg-white">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="text-xs uppercase bg-gray-100 text-gray-600">
              <tr>
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {blogs.map((blog, index) => (
                <tr key={blog._id} className="hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-600">{index + 1}</td>
                  <td className="px-6 py-4">{blog.title}</td>
                  <td className="px-6 py-4">{Moment(blog.createdAt).format('MMMM Do, YYYY')}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold 
                      ${blog.isPublished ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {blog.isPublished ? 'Published' : 'Unpublished'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => changeBlogStatus(blog._id)}
                        className={`text-sm px-4 py-2 border border-gray-700 text-gray-800 rounded-md 
                 hover:bg-gray-800 hover:text-white transition duration-200`}
                      >
                        {blog.isPublished ? 'Unpublish' : 'Publish'}
                      </button>

                      <button
                        onClick={() => deleteBlogList(blog._id)}
                        title="Delete Blog"
                        className="w-10 h-10 flex items-center justify-center text-red-500 hover:text-red-700 transition duration-200"
                      >
                        <img src={assets.cross_icon} alt="Delete" className="w-6 h-6" />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
