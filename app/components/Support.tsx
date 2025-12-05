import React from "react";
import { Star } from "lucide-react";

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
              SaaS become a common delivery model for many business application,
              including office software, messaging software, payroll processing
              software, DBMS software, management software
            </p>
            <div className="mt-8 grid grid-cols-2 gap-8">
              <div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="mt-2 text-gray-600">
                  <span className="font-bold">4.9</span> / 5 rating
                </p>
                <p className="text-gray-500">databricks</p>
              </div>
              <div>
                <div className="flex items-center">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                  <Star className="w-5 h-5 text-gray-300" />
                </div>
                <p className="mt-2 text-gray-600">
                  <span className="font-bold">4.8</span> / 5 rating
                </p>
                <p className="text-gray-500">Chainalysis</p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <div className="flex items-start space-x-2">
                <div className="bg-white p-2  shadow">
                  <svg
                    width="27"
                    height="25"
                    viewBox="0 0 27 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M26 12.25H21L17.25 23.5L9.75 1L6 12.25H1"
                      stroke="#54BD95"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    Publishing
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Plan, collaborate, and publishing your contetn that drivees
                    meaningful engagement and growth for your barnd
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-start space-x-2">
                <div className="bg-white p-2  shadow">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 30 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M26.512 19.8626C25.7168 21.7432 24.473 23.4004 22.8894 24.6892C21.3057 25.9781 19.4305 26.8594 17.4276 27.2561C15.4247 27.6528 13.3551 27.5528 11.3997 26.9648C9.44436 26.3769 7.66281 25.3189 6.2108 23.8834C4.75879 22.4479 3.68055 20.6785 3.07032 18.73C2.4601 16.7815 2.33648 14.7132 2.71027 12.7059C3.08407 10.6986 3.9439 8.81338 5.21458 7.21513C6.48527 5.61689 8.12813 4.35424 9.99953 3.5376"
                      stroke="#54BD95"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M27.5 15C27.5 13.3585 27.1767 11.733 26.5485 10.2165C25.9203 8.69989 24.9996 7.3219 23.8388 6.16117C22.6781 5.00043 21.3001 4.07969 19.7835 3.45151C18.267 2.82332 16.6415 2.5 15 2.5V15H27.5Z"
                      stroke="#54BD95"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-800">Analytics</h3>
                  <p className="mt-2 text-gray-600">
                    Analyze your performance and create goegeous report
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-start space-x-2">
                <div className="bg-white p-2  shadow">
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 25 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.75 1C18.7554 1 17.8016 1.39509 17.0983 2.09835C16.3951 2.80161 16 3.75544 16 4.75V19.75C16 20.7446 16.3951 21.6984 17.0983 22.4017C17.8016 23.1049 18.7554 23.5 19.75 23.5C20.7446 23.5 21.6984 23.1049 22.4017 22.4017C23.1049 21.6984 23.5 20.7446 23.5 19.75C23.5 18.7554 23.1049 17.8016 22.4017 17.0983C21.6984 16.3951 20.7446 16 19.75 16H4.75C3.75544 16 2.80161 16.3951 2.09835 17.0983C1.39509 17.8016 1 18.7554 1 19.75C1 20.7446 1.39509 21.6984 2.09835 22.4017C2.80161 23.1049 3.75544 23.5 4.75 23.5C5.74456 23.5 6.69839 23.1049 7.40165 22.4017C8.10491 21.6984 8.5 20.7446 8.5 19.75V4.75C8.5 3.75544 8.10491 2.80161 7.40165 2.09835C6.69839 1.39509 5.74456 1 4.75 1C3.75544 1 2.80161 1.39509 2.09835 2.09835C1.39509 2.80161 1 3.75544 1 4.75C1 5.74456 1.39509 6.69839 2.09835 7.40165C2.80161 8.10491 3.75544 8.5 4.75 8.5H19.75C20.7446 8.5 21.6984 8.10491 22.4017 7.40165C23.1049 6.69839 23.5 5.74456 23.5 4.75C23.5 3.75544 23.1049 2.80161 22.4017 2.09835C21.6984 1.39509 20.7446 1 19.75 1Z"
                      stroke="#54BD95"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    Engagement
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Quiuckly navigate you anda engage with your adience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;
