import React from 'react';
import { Star } from 'lucide-react';

const Support = () => {
  return (
    <section className="py-20 bg-[#F9F8FE]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              How we support our pratner all over the world
            </h2>
            <p className="mt-4 text-gray-600">
              SaaS become a common delivery model for many business application, including office software, messaging software, payroll processing software, DBMS software, management software
            </p>
            <div className="mt-8 grid grid-cols-2 gap-8">
              <div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="mt-2 text-gray-600"><span className="font-bold">4.9</span> / 5 rating</p>
                <p className="text-gray-500">databricks</p>
              </div>
              <div>
                <div className="flex items-center">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                   <Star className="w-5 h-5 text-gray-300" />
                </div>
                <p className="mt-2 text-gray-600"><span className="font-bold">4.8</span> / 5 rating</p>
                <p className="text-gray-500">Chainalysis</p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-gray-800">Publishing</h3>
              <p className="mt-2 text-gray-600">Plan, collaborate, and publishing your contetn that drivees meaningful engagement and growth for your barnd</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Analytics</h3>
              <p className="mt-2 text-gray-600">Analyze your performance and create goegeous report</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Engagement</h3>
              <p className="mt-2 text-gray-600">Quiuckly navigate you anda engage with your adience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Support
