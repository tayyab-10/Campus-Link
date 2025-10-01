import React, { useEffect, useState } from 'react';
import {
  BarChart, PieChart, Bar, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import {
  BriefcaseIcon, UserGroupIcon,
  ChartBarIcon, ClipboardDocumentCheckIcon,
} from '@heroicons/react/24/outline';

import UserOptions from './SpeedDial';

import { useDispatch, useSelector } from 'react-redux';
import {
  getAllSocietyRequests,
  approveSocietyRequest,
  rejectSocietyRequest,
} from '../../../Actions/RegisterSocietyAction';
import { getSocietiesAdmin } from '../../../Actions/societyactions';
import ReusableModal from '../../ReuseableModal2/reuseableModal';
import SocietyDetailsModal from './SocietyDetailsModal';
import { message } from 'antd';
// import {ReusableModal} from "../../ReuseableModal2/reuseableModal"
const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

const CreatorProfile = () => {
  const dispatch = useDispatch();

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [expandedImage, setExpandedImage] = useState({
    isExpanded: false,
    src: null,
    alt: ''
  });
  const [selectedSociety, setSelectedSociety] = useState(null);
  const [societyModalOpen, setSocietyModalOpen] = useState(false);


  const { requests = [], loading } = useSelector((state) => state.RequestSocitey);
  const { societies = []} = useSelector((state) => state.GetSocieties);

  const creatorDetails = {
    name: "Muhammad Tayyab",
    role: "Platform Administrator",
    email: "mu.tayyab001@gmail.com",
    totalSocieties: societies?.length || 0,
    pendingRequests: requests?.length || 0,
  };

  const analyticsData = [
    { name: 'Jan', societies: 3 },
    { name: 'Feb', societies: 4 },
    { name: 'Mar', societies: 1 },
    { name: 'Apr', societies: 3 },
    { name: 'May', societies: 2 },
  ];

  const societyCategories = [
    { name: 'Technical', value: 4 },
    { name: 'Cultural', value: 5 },
    { name: 'Sports', value: 2 },
    { name: 'Academic', value: 2 },
  ];

  useEffect(() => {
    dispatch(getAllSocietyRequests());
    dispatch(getSocietiesAdmin())
  }, [dispatch]);

  const openModal = (request) => {
    setSelectedRequest(request);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedRequest(null);
    setExpandedImage({
      isExpanded: false,
      src: null,
      alt: ''
    });
  };


const handleApprove = async (id) => {
  try {
    const res = await dispatch(approveSocietyRequest(id));
    const success = res?.success;
    const messageText = res?.message;

     if (success) {
      message.success(messageText || "Society request approved successfully!");
    } else if (messageText) {
      message.error(messageText);
    } else {
      message.error(
        "There is some mismatch in the data of the requested society. An email has been sent to the society president for correction."
      );
      // await dispatch(rejectSocietyRequest(id));
    }
    await dispatch(getAllSocietyRequests());
    closeModal();
  } catch (err) {
    const errorMsg =
      err?.response?.data?.message || "Failed to approve society request.";
    message.error(errorMsg);
  }
};


const handleReject = async (id) => {
  try {
    const res = await dispatch(rejectSocietyRequest(id));

    const success = res?.success;
    const messageText = res?.message;
    const errorText = res?.error

    if (success || typeof success === 'undefined') {
      message.success("Society request rejected.");
    } else if (
      errorText === "Email not found in database" ||
      messageText === "Email not found in database"
    ) {
      message.error("The provided email is not registered in our database. Please use a valid university email.");
    } else {
      message.error(messageText || "Something went wrong during rejection.");
    }

    await dispatch(getAllSocietyRequests());
    closeModal();
  } catch {
    message.error("Failed to reject society request.");
  }
};

  const handleExpandImage = (src, alt) => {
    setExpandedImage({
      isExpanded: true,
      src,
      alt
    });
  };

  const handleCloseExpandedImage = () => {
    setExpandedImage({
      isExpanded: false,
      src: null,
      alt: ''
    });
  };

  
const openSocietyModal = (society) => {
  setSelectedSociety(society);
  setSocietyModalOpen(true);
};

const closeSocietyModal = () => {
  setSocietyModalOpen(false);
  setSelectedSociety(null);
};

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <UserOptions />

      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <div className="flex items-center gap-6">
          <div className="bg-blue-100 p-4 rounded-xl">
            <BriefcaseIcon className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{creatorDetails.name}</h1>
            <p className="text-gray-600">{creatorDetails.role}</p>
            <p className="text-sm text-gray-500 mt-1">{creatorDetails.email}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <UserGroupIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Societies</p>
              <p className="text-2xl font-bold text-gray-900">{creatorDetails.totalSocieties}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <ClipboardDocumentCheckIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Pending Requests</p>
              <p className="text-2xl font-bold text-gray-900">{creatorDetails.pendingRequests}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Active Members</p>
              <p className="text-2xl font-bold text-gray-900">1,234</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Society Growth</h3>
          <BarChart width={500} height={300} data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="societies" fill="#3B82F6" />
          </BarChart>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Society Categories</h3>
          <PieChart width={500} height={300}>
            <Pie
              data={societyCategories}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {societyCategories.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>

      {/* Pending Requests Section */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Pending Society Requests</h3>
        <div className="space-y-4">
          {loading ? (
            <p>Loading...</p>
          ) : requests?.length === 0 ? (
            <p className="text-gray-500">No pending requests.</p>
          ) : (
            requests.map((request) => (
              <div
                key={request._id}
                onClick={() => openModal(request)}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition"
              >
                <div>
                  <h4 className="font-medium text-gray-900">{request.societyName}</h4>
                  <p className="text-sm text-gray-500">
                    {request.category} • {request.contactEmail}
                  </p>
                </div>
                <span className="text-sm text-blue-500">View</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Societies Table */}
      <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
  <h3 className="text-lg font-semibold mb-4">All Societies</h3>
  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-gray-500 border-b">
          <th className="pb-3">Society Name</th>
          <th className="pb-3">President</th>
          <th className="pb-3">Email</th>
          <th className="pb-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {societies.length === 0 ? (
          <tr><td className="py-4 text-gray-500" colSpan={4}>No societies found.</td></tr>
        ) : (
          societies.map((society) => (
            <tr key={society._id} className="border-b last:border-b-0">
              <td className="py-4 font-medium text-gray-800">{society.Societyname}</td>
              <td className="py-4">{society.PresidentName}</td>
              <td className="py-4">{society.email}</td>
              <td className="py-4">
                <button
                  onClick={() => openSocietyModal(society)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  View Details
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>


     {/* Society Requests Modal */}
      <ReusableModal
        isOpen={modalOpen}
        onClose={closeModal}
        actions={
          <>
            <button
              onClick={() => handleReject(selectedRequest?._id)}
              className="px-6 py-2.5 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors focus:outline-none focus:ring-2 focus:ring-red-100"
            >
              Reject Request
            </button>
            <button
              onClick={() => handleApprove(selectedRequest?._id)}
              className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-100"
            >
              Approve Society
            </button>
          </>
        }
      >
        {selectedRequest && (
          <SocietyDetailsModal 
            society={selectedRequest} 
            onClose={closeModal}
          />
        )}
      </ReusableModal>

      {/* Society Details Modal */}
      <ReusableModal
  isOpen={societyModalOpen}
  onClose={closeSocietyModal}
  title={selectedSociety?.Societyname || 'Society Details'}
>
  {selectedSociety && (
    <div className="space-y-6">
      {/* Society Picture */}
      {selectedSociety.picture?.url && (
        <img
          src={selectedSociety.picture.url}
          alt="Society"
          className="w-full h-56 object-cover rounded-lg shadow"
        />
      )}

      {/* Info Section */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">Society Information</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-gray-500">President</p>
            <p className="text-gray-800">{selectedSociety.PresidentName}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Email</p>
            <p className="text-gray-800">{selectedSociety.email}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">Description</h3>
        <p className="text-gray-700">{selectedSociety.description}</p>
      </div>

      {/* Social Links */}
      {selectedSociety.social_links?.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">Social Links</h3>
          <ul className="space-y-2 list-disc list-inside text-blue-600">
            {selectedSociety.social_links.map((link, index) => (
              <li key={index}>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )}
</ReusableModal>


      {/* Expanded Image Overlay */}
      {expandedImage.isExpanded && (
        <div 
          className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4"
          onClick={handleCloseExpandedImage}
        >
          <div className="relative max-w-full max-h-full">
            <img
              src={expandedImage.src}
              alt={expandedImage.alt}
              className="max-w-full max-h-[90vh] object-contain"
            />
            <button
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleCloseExpandedImage();
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-0 right-0 text-center text-white text-sm opacity-80">
              Click anywhere or press ESC to close
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorProfile;