import React from 'react';
import Image from 'next/image';

const Benefits = () => {
  const benefits = [
    'Free Consulting With Expert Saving Money',
    'Online Banking',
    'Investment Report Every Month',
    'Saving Money For The Future',
    'Online Transaction',
  ];

  return (
    <section className="py-20 bg-white overflow-hidden ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800">What Benifit Will You Get</h2>
            <ul className="mt-8 space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center">
                  <svg className="w-6 h-6 text-[#54BD95] mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  <span className="text-gray-600">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative z-10">
            <Image src="/benifit.png" alt="Benefits" width={600} height={400} objectFit="contain" />
            <div className="absolute top-10 left-10 bg-white rounded-lg shadow-lg p-4 flex items-center">
              <Image src="/Ellipse 54.png" alt="Amanda Young" width={40} height={40} className="rounded-full" />
              <div className="ml-4">
                <p className="font-bold">Amanda Young</p>
                <p className="text-sm text-gray-500">Expert Saving Money</p>
              </div>
            </div>
            <div className="absolute bottom-10 right-10 bg-white rounded-lg shadow-lg p-4">
              <p className="flex items-center"><svg className="w-5 h-5 text-[#54BD95] mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Money Transfer Successful</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
