import React, { useContext } from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home.jsx';
import Blog from './pages/Blog.jsx';
import Layout from "./pages/admin/Layout.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx"
import AddBlog from "./pages/admin/AddBlog.jsx";
import ListBlog from "./pages/admin/ListBlog.jsx";
import Comments from "./pages/admin/Comments.jsx"
import { AppContext } from './context/AppContext.jsx';
import AdminPanel from './components/admin/AdminPanel.jsx';


const App = () => {

  const { isLoggedIn, user } = useContext(AppContext);

  return (
    <div>
      <Routes>
        {/* Home Route  */}
        <Route path="/" element={<Home />} />
        {/* Blog Route  */}
        <Route path='/blog/:id' element={<Blog />} />
        {/* Admin Routes  */}
        {
          user ? <Route path='/admin' element={<Layout />} >
            <Route index element={<Dashboard />} />
            <Route path='add-blog' element={<AddBlog />} />
            <Route path='list-blog' element={<ListBlog />} />
            <Route path='comments' element={<Comments />} />
          </Route> : <Route path='/admin' element={<AdminPanel />} />
        }
      </Routes>
    </div>
  )
}

export default App
