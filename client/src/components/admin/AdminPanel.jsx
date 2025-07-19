import React, { useContext, useState } from 'react'
import { assets } from "../../assets/assets"
import axios from "axios"
import { toast } from "react-hot-toast";
import { AppContext } from "../../context/AppContext.jsx"

const AdminPanel = () => {


  const { setUser, setIsLoggedIn, URI } = useContext(AppContext);

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev)
  }

  const adminLogin = async (ev) => {
    try {
      ev.preventDefault();

      const { data } = await axios.post(URI + "/api/auth/admin/login", { email, password }, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      });


      if (data.success) {
        setUser(data.data);
        setIsLoggedIn(true);
        toast.success(data.message);
      }

    } catch (err) {
      toast.error(err.response.data.message)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 px-4">
      <div className="w-full max-w-sm p-6 sm:p-8 bg-white border border-purple-100 shadow-2xl rounded-2xl transition-all duration-300">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-1">
            <span className="text-indigo-600">Admin</span> Login
          </h1>
          <p className="text-sm text-gray-500">Enter your credentials to access the admin panel</p>
        </div>

        <form onSubmit={adminLogin} className="mt-6 space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white focus-within:ring-2 focus-within:ring-indigo-200">
              <img src={assets.email_icon} alt="" className="w-5 h-5 mr-2 opacity-70" />
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                placeholder="Enter your email"
                className="w-full outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white relative focus-within:ring-2 focus-within:ring-indigo-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-gray-400 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                />
              </svg>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(ev) => setPassword(ev.target.value)}
                placeholder="Enter your password"
                className="w-full outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400"
              />
              <span
                onClick={toggleShowPassword}
                className="absolute right-3 cursor-pointer text-gray-500 hover:text-indigo-600"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                )}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-full hover:bg-indigo-700 transition-all font-medium shadow-sm hover:shadow-md"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );

}

export default AdminPanel
