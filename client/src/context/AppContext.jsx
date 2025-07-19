import { useState, createContext, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext({});

export const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [blogs, setBlogs] = useState([]);             // List of blogs
  const [selectedBlog, setSelectedBlog] = useState(null); // Single blog detail
  const URI = import.meta.env.VITE_BACKEND_URI;


  const fetchAdminProfileDetails = async () => {
    try {

      const { data } = await axios.get(URI + "/api/auth/admin/profile", { withCredentials: true });

      if (data.success) {
        setUser(data.data);
        setIsLoggedIn(true);
      }

    } catch (err) {
      console.log(err.response.data.message)
    }
  }


  useEffect(() => {
    fetchAdminProfileDetails();
  }, []);

  const value = {
    user, setUser,
    isLoggedIn, setIsLoggedIn,
    blogs, setBlogs,
    selectedBlog, setSelectedBlog,
    URI
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
