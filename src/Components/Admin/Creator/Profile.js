import React, { useEffect } from 'react';
import { BarChart, PieChart, Bar, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { BriefcaseIcon, UserGroupIcon, ChartBarIcon, ClipboardDocumentCheckIcon } from '@heroicons/react/24/outline';
import Sidebar from './SpeedDial';
import UserOptions from './SpeedDial';

const CreatorProfile = () => {
  // Dummy data - replace with real data from your API
  const creatorDetails = {
    name: "Muhammad Tayyab",
    role: "Platform Administrator",
    email: "mu.tayyab001@gmail.com",
    totalSocieties: 13,
    pendingRequests: 5,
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

  const pendingRequests = [
    { id: 1, societyName: 'Tech Innovators', category: 'Technical', requester: 'Umaima@gmail.com' },
    { id: 2, societyName: 'Drama Club', category: 'Cultural', requester: 'laiba@gmail.com' },
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  useEffect(() => {
    // Fetch creator analytics and pending requests here
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <UserOptions/>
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
          {pendingRequests.map((request) => (
            <div key={request.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">{request.societyName}</h4>
                <p className="text-sm text-gray-500">{request.category} • {request.requester}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition">
                  Approve
                </button>
                <button className="px-4 py-2 bg-red-100 text-red-800 rounded-lg hover:bg-red-200 transition">
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Societies Table (You can paginate this in real implementation) */}
      <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
        <h3 className="text-lg font-semibold mb-4">All Societies</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3">Society Name</th>
                <th className="pb-3">President</th>
                <th className="pb-3">Members</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, i) => (
                <tr key={i} className="border-b last:border-b-0">
                  <td className="py-4">Tech Society {i + 1}</td>
                  <td className="py-4">president{i}@uni.edu</td>
                  <td className="py-4">{(i + 1) * 15}</td>
                  <td className="py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      Active
                    </span>
                  </td>
                  <td className="py-4">
                    <button className="text-blue-600 hover:text-blue-800">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CreatorProfile;