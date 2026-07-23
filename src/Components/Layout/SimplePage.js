import React from "react";

const SimplePage = ({ title, description }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
    <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl p-10 border border-blue-100 text-center">
      <h1 className="text-4xl font-extrabold text-blue-700 mb-4">{title}</h1>
      <p className="text-lg text-gray-600 mb-6">{description}</p>
      <div className="mt-8 text-gray-400">This is a placeholder page. Add your content here.</div>
    </div>
  </div>
);

export default SimplePage;
