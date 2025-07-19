import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import BlogList from '../components/BlogList'
import NewsLetter from '../components/NewsLetter'
import Footer from '../components/Footer'
import { assets } from '../assets/assets'

const Home = () => {
  return (
    <>
      {/* Gradient background */}
      <img 
        src={assets.gradientBackground} 
        alt="Gradient Background" 
        className="fixed top-0 left-0 w-full h-full object-cover opacity-40 -z-10 pointer-events-none" 
      />

      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        <Header />
        <BlogList />
        <NewsLetter />
      </main>
      <Footer />
    </>
  )
}

export default Home
