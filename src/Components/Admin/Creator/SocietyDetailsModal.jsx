import React from 'react';

const SocietyDetailsModal = ({ society, onClose, onApprove, onReject }) => {
  return (
    <div className="space-y-6">
      {/* Society Banner with gradient overlay */}
      <div className="relative rounded-xl overflow-hidden h-64">
        <img
          src={society?.societybanner?.url}
          alt="Society Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <h2 className="absolute bottom-4 left-6 text-white text-2xl font-bold">
          {society.societyName}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Society Details */}
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">
              Society Details
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">University Name</p>
                <p className="text-gray-800">{society.university}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Contact Email</p>
                <p className="text-gray-800">{society.contactEmail}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Status</p>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    society.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : society.status === 'approved'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {society.status}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">Description</h3>
            <p className="text-gray-700">{society.description}</p>
          </div>

          <p className="text-gray-400 text-xs mt-2">
            Requested on:{' '}
            {new Date(society.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>

        {/* Right Side - Presidential Proof */}
        <div className="flex items-start justify-center">
          <img
            src={society?.presidentialProof?.url}
            alt="Presidential Proof"
            className="w-full max-w-md rounded-lg shadow-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default SocietyDetailsModal;
