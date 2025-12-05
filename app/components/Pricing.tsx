import React from 'react';

const Pricing = () => {
  return (
    <section className="py-20 bg-gradient-to-b overflow-hidden from-white to-teal-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-800">Choose Plan That&apos;s Right For You</h2>
          <p className="mt-4 text-gray-600">Choose plan that works best for you, feel free to contact us</p>
          <div className="mt-8">
            <div className="inline-flex bg-white shadow rounded-md p-1 space-x-2">
              <button className="px-6 py-2 rounded-full text-gray-600 font-medium">Bill Monthly</button>
              <button className="px-6 py-2 rounded-md bg-[#54BD95] text-white font-medium">Bill Yearly</button>
            </div>
          </div>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <div className="bg-white rounded-lg shadow p-8">
            <h3 className="text-2xl font-bold text-gray-800 text-center">Free</h3>
            <p className="mt-2 text-gray-600 text-center">Have a go and test your <br /> superpowers</p>
            <p className="mt-6 text-2xl font-bold text-gray-800 text-center">$0</p>
            <ul className="mt-8 space-y-4 bg-[#F9FAFB] p-5 rounded-2xl">
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>2 Users</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>2 Files</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Public Share & Comments</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Chat Support</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>New income apps</li>
            <a href="#" className="mt-8 block text-center bg-white shadow  border-gray-300 text-[#54BD95] px-6 py-3 rounded-2xl hover:bg-gray-50">Signup for free</a>
            </ul>
          </div>

          {/* Pro Plan */}
          <div className="relative rounded-lg p-8 bg-[url('/Frame.png')] bg-no-repeat text-white overflow-hidden">
         
            <h3 className="text-2xl font-bold text-center">Pro</h3>
            <p className="mt-2 text-center">Experiment the power <br /> of infinite possibilities</p>
            <p className="mt-4 text-2xl font-bold text-center">$8 <span className="text-lg">/ month</span></p>
            <p className="text-sm bg-[#85DAB9] my-3 p-3 mx-20 rounded-2xl text-white font-bold text-center">Save $50 a year</p>
            <ul className="mt-8 space-y-4 bg-[#ffffff] text-black p-5 rounded-2xl">
              <li className="flex items-center"><svg className="w-6 h-6 mr-3 text-[#54BD95]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>4 Users</li>
              <li className="flex items-center"><svg className="w-6 h-6 mr-3 text-[#54BD95]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>All apps</li>
              <li className="flex items-center"><svg className="w-6 h-6 mr-3 text-[#54BD95]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Unlimited editable exports</li>
              <li className="flex items-center"><svg className="w-6 h-6 mr-3 text-[#54BD95]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Folders and collaboration</li>
              <li className="flex items-center"><svg className="w-6 h-6 mr-3 text-[#54BD95]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>All incoming apps</li>
            <a href="#" className="mt-8 block text-center bg-[#85DAB9] shadow text-white px-6 py-3 rounded-2xl hover:bg-gray-100">Go to pro</a>
            </ul>
          </div>

          {/* Business Plan */}
          <div className="bg-white rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 text-center">Business</h3>
            <p className="mt-2 text-gray-600 text-center">Unveil new superpowers and join the Design Leaque</p>
            <p className="mt-6 text-2xl font-bold text-gray-800 text-center">$16</p>
            <ul className="mt-8 space-y-4 bg-[#F9FAFB] p-5 rounded-2xl text-black">
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>All the features of pro plan</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Account success Manager</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Single Sign-On (SSO)</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Co-conception pogram</li>
              <li className="flex items-center"><svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Collaboration-Soon</li>
            <a href="#" className="mt-8 block text-center bg-white shadow border-gray-300 text-[#54BD95] px-6 py-3 rounded-2xl hover:bg-gray-50">Goto Business</a>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
