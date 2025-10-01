import React from "react";

const FormDetailsModal = ({ form, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-8 w-full max-w-2xl shadow-2xl">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Form Details</h3>

        {/* Show all responses */}
        <div className="space-y-4">
          {form.responses.map((response, idx) => (
            <div key={idx} className="p-4 border-b">
              <h4 className="text-lg font-semibold text-gray-900">{response.fieldName}</h4>
              <p className="text-gray-700">{response.value}</p>
            </div>
          ))}
        </div>

        {/* Close Button */}
        <div className="mt-6 flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormDetailsModal;
