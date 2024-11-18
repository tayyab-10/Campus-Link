import { message } from "antd";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete, AiOutlinePlus } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getSocietyMembers} from "../../../Actions/societyactions";

// Placeholder data
const initialLeads = [
  { id: 1, name: "John Doe", email: "john@example.com", team: "Team Alpha", role: "Lead" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", team: "Team Beta", role: "Lead" },
];

const initialmember = [
  { id: 1, name: "Alice Brown", email: "alice@example.com", team: "Team Alpha", role: "Member" },
  { id: 2, name: "Bob Green", email: "bob@example.com", team: "Team Beta", role: "Member" },
  { id: 3, name: "Charlie White", email: "charlie@example.com", team: "-", role: "Member" },
];

const Societymember = () => {
    const dispatch=useDispatch()

  const [leads, setLeads] = useState(initialLeads);
  const [member, setmember] = useState(initialmember);
//   const {loading,isAuthenticated,members}=useSelector((state)=>state.GetSocietymember)
 
   useEffect(() => {
    // if(error){
    //     message["error"](error)
    //     dispatch(clearError)
    // }
   
       dispatch(getSocietyMembers())
    
   }, [dispatch])
   









  // Function to handle role change
  const handleRoleChange = (id, newRole) => {
    const updatedmember = member.map((member) =>
      member.id === id ? { ...member, role: newRole } : member
    );

    // Check if the role is changed to "Lead"
    const newLead = updatedmember.find((member) => member.id === id && newRole === "Lead");

    if (newLead) {
      setLeads([...leads, { ...newLead, role: "Lead" }]); // Add to leads
      setmember(updatedmember.filter((member) => member.id !== id)); // Remove from member
    } else {
      setmember(updatedmember);
    }
  };

  // Delete handlers
  const deleteLead = (id) => setLeads(leads.filter((lead) => lead.id !== id));
  const deleteMember = (id) => setmember(member.filter((member) => member.id !== id));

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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Society member Management</h1>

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
              <tr key={lead.id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-4">{lead.name}</td>
                <td className="py-3 px-4">{lead.email}</td>
                <td className="py-3 px-4">{lead.team}</td>
                <td className="py-3 px-4">{lead.role}</td>
                <td className="py-3 px-4 text-center">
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

      {/* member Section */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">member</h2>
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
            {member.map((member) => (
              <tr key={member.id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-4">{member.name}</td>
                <td className="py-3 px-4">{member.email}</td>
                <td className="py-3 px-4">{member.team}</td>
                <td className="py-3 px-4">
                  <select
                    value={member.role}
                    onChange={(e) => handleRoleChange(member.id, e.target.value)}
                    className="border rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Member">Member</option>
                    <option value="Lead">Lead</option>
                    <option value="Admin">Admin</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => deleteMember(member.id)}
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

export default Societymember;
