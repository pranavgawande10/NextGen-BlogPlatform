import React from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';

const navItems = [
    { path: '/admin', icon: assets.home_icon, label: 'Dashboard' },
    { path: '/admin/add-blog', icon: assets.add_icon, label: 'Add Blogs' },
    { path: '/admin/list-blog', icon: assets.list_icon, label: 'Blog Lists' },
    { path: '/admin/comments', icon: assets.comment_icon, label: 'Comments' },
];

const Sidebar = () => {
    const baseStyle = 'flex items-center gap-3 py-3.5 px-4 md:px-6 min-w-full md:min-w-64 transition-colors duration-200';
    const activeStyle = 'bg-purple-100 border-r-4 border-purple-500 text-purple-900';
    const hoverStyle = 'hover:bg-gray-100';

    return (
        <div className="flex flex-col border-r border-gray-200 min-h-screen bg-white pt-6">
            {navItems.map(({ path, icon, label }) => (
                <NavLink
                    key={path}
                    end
                    to={path}
                    className={({ isActive }) =>
                        `${baseStyle} ${hoverStyle} ${isActive ? activeStyle : 'text-gray-700'}`
                    }
                >
                    <img src={icon} alt="" className="w-5 min-w-4" />
                    <p className="hidden md:inline-block font-medium">{label}</p>
                </NavLink>
            ))}
        </div>
    );
};

export default Sidebar;
