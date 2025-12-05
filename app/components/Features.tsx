import React from 'react';
import Image from 'next/image';

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center ">
            <h2 className="text-4xl font-bold text-gray-800">Our Features <br /> you cab get</h2>
            <p className="mt-4 text-gray-600 max-w-lg">
              We offer a variety of interesting features that you can help increase your
              <br />
              productivity at work and manage your project easily
            </p>
          <a href="#" className="mt-8 md:mt-0 inline-block rounded-full bg-teal-500 text-white px-6 py-3 hover:bg-teal-600">
            Get Started
          </a>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex justify-center mb-6">
              <Image src="/collboration-teams .png" alt="Collaboration Teams" width={400} height={150} objectFit="contain" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-800">Collaboration Teams</h3>
            <p className="mt-2 text-gray-600">Here you can handle projects together with team virtually</p>
          </div>
          <div>
            <div className="flex justify-center mb-6">
              <Image src="/cloud-storage.png" alt="Cloud Storage" width={400} height={150} objectFit="contain" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-800">Cloud Storage</h3>
            <p className="mt-2 text-gray-600">No need to worry about storage because we provide storage up to 2 TB</p>
          </div>
          <div>
            <div className="flex justify-center mb-6">
              <Image src="/dailyanalytics.png" alt="Daily Analytics" width={400} height={150} objectFit="contain" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-800">Daily Analytics</h3>
            <p className="mt-2 text-gray-600">We always provide useful information to make it easier for you every day</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;