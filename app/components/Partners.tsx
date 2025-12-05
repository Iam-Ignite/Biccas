import React from 'react';
import Image from 'next/image';

const Partners = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            More than 25,000 teams use Collabs
          </h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            <div className="flex justify-center">
              <Image src="/partner-logo.png" alt="Unsplash" width={120} height={40} />
            </div>
            <div className="flex justify-center">
              <Image src="/partner-logo1.png" alt="Notion" width={120} height={40} />
            </div>
            <div className="flex justify-center">
              <Image src="/partner-logo2.png" alt="INTERCOM" width={120} height={40} />
            </div>
            <div className="flex justify-center">
              <Image src="/partner-logo3.png" alt="descript" width={120} height={40} />
            </div>
            <div className="flex justify-center">
              <Image src="/partner-logo4.png" alt="grammarly" width={120} height={40} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
