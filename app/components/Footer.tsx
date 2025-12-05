import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white pt-20 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold">Biccas</h3>
            <p className="mt-2 text-gray-400">Get started now try our product</p>
            <form className="mt-4 flex relative">
              <input type="email" placeholder="Enter your email here" className="w-full px-4 py-3 rounded-full bg-gray-700 border-gray-600 focus:outline-none focus:ring-[#54BD95] text-white" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#54BD95] p-2 rounded-full hover:bg-[#54BD95]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold">Support</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Help centre</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Account information</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold">Help and Solution</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Talk to support</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Support docs</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">System status</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Covid responde</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold">Product</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Update</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Security</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Beta test</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Pricing product</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-700 flex justify-between items-center">
          <p className="text-gray-400">&copy; 2022 Biccas Inc. Copyright and rights reserved</p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white">Terms and Condtions</a>
            <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
