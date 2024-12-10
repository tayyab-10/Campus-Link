import React from "react";

const SocietiesList = ({ societies }) => {
  return (
    <div className="w-full p-4 bg-gray-100 rounded-lg shadow-md">
      <h4 className="text-lg font-medium mb-4 text-gray-400">Societies</h4>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.isArray(societies) && societies.length > 0 ? (
          societies.map((societyItem, index) => (
            <li
              key={index}
              className="border bg-white rounded-lg p-4 hover:scale-105 transition-transform duration-300 hover:bg-gray-300 hover:shadow-lg"
            >
              {/* Check if societyItem.societyId exists before accessing its properties */}
              {societyItem.societyId ? (
                <>
                  <h5 className="font-semibold text-gray-800 mb-1">
                    {societyItem.societyId.name}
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
          <li className="text-gray-500 col-span-full text-center">
            No societies available
          </li>
        )}
      </ul>
    </div>
  );
};

export default SocietiesList;
