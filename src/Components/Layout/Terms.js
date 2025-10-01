import React from "react";

const Terms = () => (
  <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Terms of <span className="text-blue-700">Service</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Last updated: June 15, 2025
        </p>
      </div>

      <div className="prose prose-lg text-gray-600 mx-auto">
        <p className="lead">
          Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Campus Link platform (the "Service") operated by Campus Link Inc. ("us", "we", or "our").
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">1. Acceptance of Terms</h2>
        <p>
          By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">2. Accounts</h2>
        <p>
          When you create an account with us, you must provide accurate, complete, and current information. Failure to do so constitutes a breach of the Terms.
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">3. User Responsibilities</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer or device.
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">4. Content</h2>
        <p>
          Our Service allows you to post, link, store, share and otherwise make available certain information, text, or other material ("Content"). You are responsible for the Content that you post on or through the Service.
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">5. Prohibited Uses</h2>
        <p>
          You may not use the Service:
        </p>
        <ul>
          <li>For any unlawful purpose</li>
          <li>To harass, abuse, or harm others</li>
          <li>To impersonate any person or entity</li>
          <li>To upload or transmit viruses or any malicious code</li>
        </ul>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">6. Termination</h2>
        <p>
          We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
        </p>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">7. Governing Law</h2>
        <p>
          These Terms shall be governed and construed in accordance with the laws of California, United States, without regard to its conflict of law provisions.
        </p>

        <div className="mt-12 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Us</h3>
          <p>
            If you have any questions about these Terms, please contact us at legal@campuslink.example.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default Terms;