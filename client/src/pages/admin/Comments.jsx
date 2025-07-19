import React, { useContext, useEffect, useState } from 'react';
import axios from "axios";
import { AppContext } from "../../context/AppContext.jsx";
import { assets } from "../../assets/assets.js";
import Moment from "moment"
import { toast } from "react-hot-toast";
import Swal from 'sweetalert2';

const Comments = () => {
  
  const [comments, setComments] = useState([]);
  const { URI } = useContext(AppContext);

  const fetchCommentDetails = async () => {
    try {
      const { data } = await axios.get(`${URI}/api/auth/admin/comments`, {
        withCredentials: true
      });
      if (data.success) {
        setComments(data.data);
      }
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  };



  const deleteComment = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This will permanently delete the comment!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (!result.isConfirmed) return;

    try {
      const { data } = await axios.delete(`${URI}/api/auth/admin/comment/${id}`, {
        withCredentials: true,
      });

      if (data.success) {
        toast.success(data.message);
        await fetchCommentDetails();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete comment.");
    }
  };




  const approveComment = async (id) => {
    const result = await Swal.fire({
      title: 'Approve this comment?',
      text: "Once approved, it will be publicly visible.",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#16a34a', // green
      cancelButtonColor: '#6b7280', // gray
      confirmButtonText: 'Yes, approve it!',
    });

    if (!result.isConfirmed) return;

    try {
      const { data } = await axios.get(`${URI}/api/auth/admin/approve-comment/${id}`, {
        withCredentials: true,
      });

      if (data.success) {
        toast.success(data.message);
        await fetchCommentDetails();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to approve comment.");
    }
  };


  useEffect(() => {
    fetchCommentDetails();
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">🗨️ Blog Comments</h1>

      <div className="bg-white border border-gray-200 rounded-xl shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-4 text-left">Blog Info</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <tr key={comment._id} className="hover:bg-blue-50">
                  <td className="px-6 py-5">
                    <div className="text-sm font-medium text-gray-900 mb-1">
                      <span className="text-blue-600">Blog:</span> {comment.blog?.title}
                    </div>
                    <div className="text-sm text-gray-700">
                      <span className="font-semibold">Name:</span> {comment.name}
                    </div>
                    <div className="text-gray-600 mt-1">
                      <span className="font-semibold">Comment:</span> {comment.content}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-gray-600 whitespace-nowrap">
                    {Moment(comment.createdAt).format('MMMM Do, YYYY')}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="flex justify-center items-center gap-4">
                      {/* Approve Button */}
                      <button
                        onClick={() => approveComment(comment._id)}
                        title={comment.isApproved ? "Approved" : "Approve"}
                        className={`p-2 rounded-full transition duration-200 
                      ${comment.isApproved ? "bg-green-100 hover:bg-green-200" : "bg-gray-100 hover:bg-gray-200"}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className={`w-6 h-6 ${comment.isApproved ? "text-green-600" : "text-gray-600"}`}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                          />
                        </svg>
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => deleteComment(comment._id)}
                        title="Delete"
                        className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition duration-200"
                      >
                        <img src={assets.bin_icon} alt="delete" className="w-5 h-5" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-gray-500 text-sm">
                  No comments available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Comments;
