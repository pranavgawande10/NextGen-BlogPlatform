import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import axios from "axios";
import { toast } from "react-hot-toast";
import { AppContext } from "../context/AppContext.jsx";

const Header = () => {


    const { setBlogs, URI } = useContext(AppContext);

    const [category, setCategory] = useState('');



    const submitHandler = async (ev) => {
        try {
            ev.preventDefault();

            const { data } = await axios.get(URI + "/api/blogs/filter", {
                params: {
                    category: category
                }
            });

            console.log(data);
            if (data.success) {
                setBlogs(data.data);
                setCategory('')
            }

        } catch (err) {
            toast.error(err.response.data.message)
        }
    }


    return (
        <div className='mx-8 sm:mx-16 xl:mx-24 relative'>
            <div className='text-center mt-20 mb-8'>
                <div className='inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 border border-purple-200 bg-gradient-to-r from-purple-100 via-pink-100 to-indigo-100 rounded-full text-sm text-indigo-600 shadow-md'>
                    <p>New: AI feature integrated</p>
                    <img src={assets.star_icon} className='w-2.5' alt="Star Icon" />
                </div>
                <h1 className='text-3xl sm:text-6xl font-semibold sm:leading-16 text-gray-700'>Your own <span className='text-indigo-600'>blogging</span> <br /> platform.</h1>
                <p className='my-6 sm:my-8 max-w-2xl m-auto max-sm:text-xs text-gray-500'>This is your space to think out loud, to share what matters, and to write without filters. Whether it's one word or a thousand, your story starts right here.</p>

                <form
                    className="flex justify-between items-center max-w-lg mx-auto border border-gray-300 bg-white rounded-full overflow-hidden shadow-sm px-2 py-1 max-sm:scale-95 transition-all"
                    onSubmit={submitHandler}
                >
                    <input
                        type="text"
                        placeholder="Search for Blogs"
                        value={category}
                        onChange={(ev) => setCategory(ev.target.value)}
                        required
                        className="flex-grow pl-4 py-2 text-gray-700 placeholder-gray-400 bg-transparent outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-indigo-500 text-white px-6 py-2 rounded-full hover:bg-indigo-600 hover:shadow-md transition-all duration-200"
                    >
                        Search
                    </button>
                </form>

            </div>

            <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-50' />
        </div>
    )
}

export default Header
