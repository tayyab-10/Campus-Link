import React from "react";
import { useNavigate } from "react-router-dom";

const Careers = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Build the Future of <span className="text-blue-700">Campus Life</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Join our mission to connect students worldwide through innovative technology.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center min-h-[200px] mb-16">
        <svg className="w-16 h-16 text-blue-200 mb-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 17v.01M12 7v6m0 8.5A9.5 9.5 0 1 1 21.5 12 9.51 9.51 0 0 1 12 21.5z" />
        </svg>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">No Opportunities Available</h2>
        <p className="text-gray-600 max-w-xl text-center">
          There are currently no open career opportunities at Campus Link.<br />
          Please check back soon &mdash; exciting roles will be available in the future!
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg border border-gray-200 p-8 md:p-12">
        <div className="md:flex items-center">
          <div className="md:w-2/3 mb-8 md:mb-0">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">Our Culture</h2>
            <p className="text-gray-600 mb-4">
              We're a fully remote team passionate about education technology. At Campus Link, you'll work with student leaders worldwide to build tools that make campus life more connected and efficient.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Competitive salaries and equity</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Flexible work hours</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Annual team retreats</span>
              </li>
            </ul>
          </div>
          <div className="md:w-1/3 md:pl-8">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Don't see your role?</h3>
              <p className="text-gray-600 mb-6">
                We're always looking for talented individuals. Send us your resume and tell us how you can contribute.
              </p>
              <button
                className="w-full py-2.5 bg-blue-600 text-white hover:bg-blue-700 rounded-md font-medium"
                onClick={() => navigate("/general-application")}
              >
                Submit General Application
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Careers;