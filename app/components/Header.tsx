"use client";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={` absolute to-0 z-50 w-full transition-colors duration-300 ${isScrolled ? 'bg-white/10 backdrop-blur-md sticky top-0 z-50' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-gray-800">
              Biccas
            </a>
          </div>
          <div className="hidden md:block">
            <nav className="flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-gray-800">Home</a>
              <a href="#" className="text-gray-600 hover:text-gray-800">Product</a>
              <a href="#" className="text-gray-600 hover:text-gray-800">FAQ</a>
              <a href="#" className="text-gray-600 hover:text-gray-800">Blog</a>
              <a href="#" className="text-gray-600 hover:text-gray-800">About Us</a>
            </nav>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-600 hover:text-gray-800">Login</Link>
              <a href="#" className="bg-teal-500 text-white px-4 rounded-full py-2 hover:bg-teal-600">
                Sign Up
              </a>
            </div>
          </div>
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-gray-800 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
