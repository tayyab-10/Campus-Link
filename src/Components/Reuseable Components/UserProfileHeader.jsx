// ProfileHeader.js
import { Avatar } from "antd";
import React from "react";

const ProfileHeader = ({ name, department, imageSrc,role }) => {
  const validImageSrc = encodeURIComponent(imageSrc);
  return (
    <div className="flex flex-col sm:flex-row items-center mb-12">
      {imageSrc && (
        <img
          src={validImageSrc}
          className="w-24 h-24 sm:w-36 sm:h-36 rounded-full border-4 border-blue-500"
        />
      )}
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left mb-6 mt-4 sm:mt-7 sm:ml-6">
        <h2 className="text-xl sm:text-2xl font-bold">{name}</h2>
        <p className="text-gray-500 text-sm sm:text-base">{department}</p>
        <p className="text-gray-500 text-sm font-semibold sm:text-base">{role}</p>
      
      </div>
    </div>
  );
};

export default ProfileHeader;
