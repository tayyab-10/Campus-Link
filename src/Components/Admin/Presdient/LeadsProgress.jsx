import React, { useState } from 'react';
import { AiOutlineDelete, AiOutlinePlus } from 'react-icons/ai';

const leadsData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', progress: 40 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', progress: 75 },
  { id: 3, name: 'Paul Adams', email: 'paul@example.com', progress: 20 },
  // Add more lead data as needed
];

const LeadsComponent = () => {
  const [leads, setLeads] = useState(leadsData);

  const deleteLead = (id) => {
    setLeads(leads.filter(lead => lead.id !== id));
  };

  const addLead = () => {
    const newLead = {
      id: leads.length + 1,
      name: 'New Lead',
      email: 'newlead@example.com',
      progress: 0,
    };
    setLeads([...leads, newLead]);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Leads Management</h2>
        <button
          onClick={addLead}
          className="flex items-center bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
        >
          <AiOutlinePlus className="mr-2" />
          Add Lead
        </button>
      </div>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <table className="min-w-full table-auto text-gray-700">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Progress</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{lead.name}</td>
                <td className="py-3 px-4">{lead.email}</td>
                <td className="py-3 px-4">
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <div>
                        <span className="font-semibold text-sm">Progress</span>
                      </div>
                    </div>
                    <div className="flex mb-2">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{ width: `${lead.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-600">{lead.progress}%</span>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => deleteLead(lead.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <AiOutlineDelete size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadsComponent;
