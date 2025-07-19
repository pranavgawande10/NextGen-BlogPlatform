import React, { useContext } from 'react'
import { assets } from "../../assets/assets"
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from '../../components/admin/Sidebar';
import axios from "axios";
import { toast } from "react-hot-toast";
import { AppContext } from "../../context/AppContext.jsx"

const Layout = () => {

  const navigate = useNavigate();

  const { setUser, setIsLoggedIn, URI } = useContext(AppContext);

  const adminLogout = async () => {
    try {

      const { data } = await axios.get(URI + "/api/auth/admin/logout", { withCredentials: true });

      if (data.success) {
        setUser(null);
        setIsLoggedIn(false);
        toast.success(data.message);
        navigate("/admin");
      }

    } catch (err) {
      toast.error(err.response.data.message)
    }
  }

  return (
    <>
      <div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12 border-b border-gray-200'>
        <img onClick={() => navigate("/admin")} className='w-32 sm:w-40 cursor-pointer' src={assets.logo} alt="logo" />
        <button onClick={adminLogout} className='text-sm px-8 py-2 bg-indigo-600 text-white rounded-full cursor-pointer'>Logout</button>
      </div>
      <div className='flex h-[calc(100vh-70px)]'>
        <Sidebar />
        <Outlet />
      </div>
    </>
  )
}

export default Layout
