import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className=" bg-gradient-to-b relative h-screen from-teal-50 to-white overflow-hidden">
      <div className="absolute top-0 left-0 w-96  h-96 bg-teal-200/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-200/50 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      <div className="container mx-auto px-4 mt-28 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 leading-tight">
              We&apos;re here to <br />
              Increase your Productivity
            </h1>
            <div className="relative w-64 h-4 mx-auto md:mx-0 mt-4">
               <Image src="/line.png" alt="line" layout="fill" objectFit="contain" />
            </div>
            <p className="mt-8 text-base text-gray-600">
              Let&apos;s make your work more organize and easily using the Taskio
              Dashboard with many of the latest featuresin managing work every day.
            </p>
            <div className="mt-8 flex justify-center md:justify-start space-x-4">
              <Link href="/login" className="bg-teal-500 text-white px-6 py-3 rounded-full text-lg hover:bg-teal-600">
                Login
              </Link>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/hero-illustration.png"
              alt="Hero Illustration"
              width={600}
              height={600}
              objectFit="contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
