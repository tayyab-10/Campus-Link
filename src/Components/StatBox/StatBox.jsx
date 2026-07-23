import React from "react";

const StatBox = ({ title, desc }) => {
  return (
    <div className="p-6 bg-blue-100 rounded-lg text-center shadow-md">
      <p className="text-sm font-medium text-gray-600">{title}</p>
      <p className="text-3xl font-bold text-blue-700">{desc}</p>
    </div>
  );
};

export default StatBox;
