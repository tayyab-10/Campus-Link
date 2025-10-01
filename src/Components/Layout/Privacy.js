import React from "react";

const Privacy = () => (
  <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Privacy <span className="text-blue-700">Policy</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Effective date: June 15, 2025
        </p>
      </div>

      <div className="prose prose-lg text-gray-600 mx-auto">
        <p className="lead">
          Campus Link ("us", "we", or "our") operates the Campus Link platform (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service.
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">Information We Collect</h2>
        <p>
          We collect several different types of information for various purposes to provide and improve our Service to you.
        </p>

        <h3 className="text-xl font-medium text-gray-900 mt-8 mb-4">Personal Data</h3>
        <p>
          While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
        </p>
        <ul>
          <li>Email address</li>
          <li>First name and last name</li>
          <li>University affiliation</li>
          <li>Cookies and Usage Data</li>
        </ul>

        <h3 className="text-xl font-medium text-gray-900 mt-8 mb-4">Usage Data</h3>
        <p>
          We may also collect information how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your computer's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">Use of Data</h2>
        <p>
          Campus Link uses the collected data for various purposes:
        </p>
        <ul>
          <li>To provide and maintain our Service</li>
          <li>To notify you about changes to our Service</li>
          <li>To allow you to participate in interactive features of our Service</li>
          <li>To provide customer support</li>
          <li>To gather analysis or valuable information so that we can improve our Service</li>
          <li>To monitor the usage of our Service</li>
          <li>To detect, prevent and address technical issues</li>
        </ul>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">Data Security</h2>
        <p>
          The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
        </p>

        <div className="mt-12 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Us</h3>
          <p className="mb-4">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ul className="space-y-2">
            <li className="flex items-start">
              <svg className="w-5 h-5 text-gray-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>privacy@campuslink.example</span>
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-gray-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span>Campus Link Inc., 123 University Ave, Suite 200, Palo Alto, CA 94301</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default Privacy;