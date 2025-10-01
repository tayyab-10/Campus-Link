import React from "react";
import { FiPlusCircle, FiUsers } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const SocietiesList = ({ societies }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full p-4 bg-gray-100 rounded-lg shadow-md">
      <h4 className="text-lg font-medium mb-4 text-gray-400">Societies</h4>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.isArray(societies) && societies.length > 0 ? (
          societies.map((societyItem, index) => (
            <li
              key={index}
              className="border bg-white rounded-lg p-4 hover:scale-105 transition-transform duration-300 hover:bg-gray-300 hover:shadow-lg cursor-pointer"
              onClick={() => {
                if (societyItem.societyId && societyItem.societyId?._id) {
                  navigate(`/society/${societyItem.societyId?._id}`);
                }
              }}
            >
              {/* Check if societyItem.societyId exists before accessing its properties */}
              {societyItem.societyId ? (
                <>
                  <h5 className="font-semibold text-gray-800 mb-1">
                    {societyItem.societyId.Societyname}
                  </h5>
                  <p className="text-sm text-gray-600">
                    {societyItem.societyId.description}
                  </p>
                </>
              ) : (
                <p className="text-sm text-gray-600">
                  Society information is unavailable
                </p>
              )}
            </li>
          ))
        ) : (
        <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200">
          <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
            <FiUsers className="text-blue-500 text-2xl" />
          </div>
          <h4 className="text-lg font-medium text-gray-800 mb-2">
            No Societies Joined Yet
          </h4>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Join societies to connect with peers, attend events, and enhance your campus experience.
          </p>
          <button className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center mx-auto">
            <FiPlusCircle className="mr-2" />
            Explore Societies
          </button>
        </div>
      )}
      </ul>
    </div>
  );
};

export default SocietiesList;
