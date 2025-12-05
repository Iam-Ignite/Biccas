import React from 'react';
import Image from 'next/image';

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold">People are Saying About DoWhith</h2>
            <p className="mt-4 text-gray-400">Everything you need to accept to payment and grow your money of manage anywhere on planet</p>
            <div className="mt-8">
              <p className="text-2xl italic">&quot;I am very helped by this E-wallet application , my days are very easy to use this application and its very helpful in my life , even I can pay a short time&quot;</p>
              <p className="mt-4 text-gray-400">_ Aria Zinanrio</p>
            </div>
            <div className="mt-8 flex space-x-4 items-center">
              <Image src="/Ellipse 54.png" alt="User 1" width={50} height={50} className="rounded-full" />
              <Image src="/Ellipse 55.png" alt="User 2" width={50} height={50} className="rounded-full" />
              <Image src="/Ellipse 56.png" alt="User 3" width={50} height={50} className="rounded-full" />
              <Image src="/Ellipse 57.png" alt="User 4" width={50} height={50} className="rounded-full" />
              <div className="w-12 h-12 rounded-full border-2 border-dashed flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" /></svg>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 text-white rounded-lg p-8">
            <h3 className="text-2xl font-bold">Get Started</h3>
            <form className="mt-6 space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400">Email</label>
                <input type="email" name="email" id="email" className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-[#54BD95] focus:border-[#54BD95]" placeholder="Enter your email" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400">Message</label>
                <textarea name="message" id="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-[#54BD95] focus:border-[#54BD95]" placeholder="What are you say?"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#54BD95] text-white px-6 py-3 rounded-md hover:bg-[var(#54BD95]">Request Demo</button>
              <p className="text-center text-sm text-gray-500">or <a href="#" className="font-medium text-[#54BD95] hover:text-[var(#54BD95]">Start Free Trial</a></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
