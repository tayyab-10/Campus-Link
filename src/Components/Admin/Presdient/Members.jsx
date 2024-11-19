import { message } from "antd";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete, AiOutlinePlus } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getSocietyMembers, getUserSocieties } from "../../../Actions/societyactions";
import { GetLeadsofSociety, updateMemberRole } from "../../../Actions/MemberAction";

const SocietyMember = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.User);
  const { societies, error } = useSelector((state) => state.GetSocieties);
  const { members: fetchedMembers,filteredMembers: fetchedLeads} = useSelector((state) => state.GetSocietyMembers);
  // const { leads: fetchedLeads } = useSelector((state) => state.GetSocietyLeads);

  const [members, setMembers] = useState([]);
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    if (error) {
      message["error"](error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user, error]);

  useEffect(() => {
    if (societies && societies.length > 0) {
      const societyId = societies[0]?.societyId._id;
      if (societyId) {
        dispatch(getSocietyMembers(societyId));
        dispatch(getSocietyMembers(societyId,"Lead"));
      } else {
        message.warning("Society ID is not available.");
      }
    }
  }, [dispatch, societies]);

  // Update members and leads data when fetched from the backend
  useEffect(() => {
    if (fetchedMembers) setMembers(fetchedMembers);
    if (fetchedLeads) setLeads(fetchedLeads);
  }, [fetchedMembers, fetchedLeads]);

  // Handle role change for members
  const handleRoleChange = (id, newRole) => {
    dispatch(updateMemberRole(id, newRole));
    // Reload the leads after updating the member role
    if (societies && societies.length > 0) {
      const societyId = societies[0]?.societyId._id;
      if (societyId) {
        dispatch(getSocietyMembers(societyId,"Lead")); // Reload leads after role update
      }
    }
  };

  // Delete handlers
  const deleteLead = (id) => setLeads(leads.filter((lead) => lead._id !== id));
  const deleteMember = (id) => setMembers(members.filter((member) => member._id !== id));

  // Add new lead handler
  const addLead = () => {
    const newLead = {
      id: leads.length + 1,
      name: "New Lead",
      email: "newlead@example.com",
      team: "Team Gamma",
      role: "Lead",
    };
    setLeads([...leads, newLead]);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Society Member Management</h1>

      {/* Leads Section */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Leads</h2>
          <button
            onClick={addLead}
            className="flex items-center bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            <AiOutlinePlus className="mr-2" />
            Add Lead
          </button>
        </div>
        <table className="min-w-full border-collapse text-gray-700">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Team</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-4">{lead.userId.name}</td>
                <td className="py-3 px-4">{lead.userId.email}</td>
                <td className="py-3 px-4">{lead.team}</td>
                <td className="py-3 px-4">{lead.role}</td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => deleteLead(lead._id)}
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

      {/* Members Section */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Members</h2>
        <table className="min-w-full border-collapse text-gray-700">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Team</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member._id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-4">{member.userId.name}</td>
                <td className="py-3 px-4">{member.userId.email}</td>
                <td className="py-3 px-4">{member.team}</td>
                <td className="py-3 px-4">
                  <select
                    value={member.role}
                    onChange={(e) => handleRoleChange(member._id, e.target.value)}
                    className="border rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Member">Member</option>
                    <option value="Lead">Lead</option>
                    <option value="Admin">Admin</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => deleteMember(member._id)}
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

export default SocietyMember;
