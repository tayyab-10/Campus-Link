import { message } from "antd";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import {
  clearError,
  getSocietyMembers,
  getUserSocieties,
} from "../../../Actions/societyactions";
import {
  updateLeadWithTeamId,
  updateMemberRole,
} from "../../../Actions/MemberAction";
import { GetAllSocietyTeams } from "../../../Actions/TeamActions";

const SocietyMember = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.User);
  const { societies, error } = useSelector((state) => state.GetSocieties);
  const { members: fetchedMembers, filteredMembers: fetchedLeads } = useSelector(
    (state) => state.GetSocietyMembers
  );
  const { teams } = useSelector((state) => state.CreateTeams);

  const [members, setMembers] = useState([]);
  const [leads, setLeads] = useState([]);
  const [allTeams, setAllTeams] = useState([]);

  // Handle errors and fetch user societies
  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user, error]);

  // Fetch society members, teams, and leads
  useEffect(() => {
    if (societies && societies.length > 0) {
      const societyId = societies[0]?.societyId._id;
      if (societyId) {
        dispatch(getSocietyMembers(societyId));
        dispatch(GetAllSocietyTeams(societyId));
        dispatch(getSocietyMembers(societyId, "Lead"));
      } else {
        message.warning("Society ID is not available.");
      }
    }
  }, [dispatch, societies]);

  // Update state when fetched data changes
  useEffect(() => {
    if (fetchedMembers) setMembers(fetchedMembers);
    if (fetchedLeads) setLeads(fetchedLeads);
    if (teams) setAllTeams(teams);
  }, [fetchedMembers, fetchedLeads, teams]);

  // Handle assigning a team to a lead
  const handleAssignTeam = (leadId, teamId) => {
    if (!teamId) {
      message.warning("Please select a valid team.");
      return;
    }
    const role = "lead";
    dispatch(updateLeadWithTeamId(leadId, teamId, role));

    // Update the lead in the UI after assignment
    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead._id === leadId
          ? { ...lead, team: allTeams.find((team) => team._id === teamId) }
          : lead
      )
    );
  };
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

  return (
    <div className="p-8 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Society Member Management
      </h1>

      {/* Leads Section */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Leads</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-gray-700">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Team</th>
                <th className="py-3 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {fetchedLeads.map((lead) => (
                <tr key={lead._id} className="border-b hover:bg-gray-100">
                  <td className="py-3 px-4">{lead.userId?.name}</td>
                  <td className="py-3 px-4">{lead.userId?.email}</td>
                  <td className="py-3 px-4">
                    {lead.teamId ? (
                      <span className="text-blue-500 font-semibold">
                        {lead.teamId.name}
                      </span>
                    ) : (
                      <select
                        onChange={(e) =>
                          handleAssignTeam(lead._id, e.target.value)
                        }
                        className="border rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Assign a Team</option>
                        {allTeams.map((team) => (
                          <option key={team._id} value={team._id}>
                            {team.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() =>
                        setLeads((prevLeads) =>
                          prevLeads.filter((l) => l._id !== lead._id)
                        )
                      }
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

      {/* Members Section */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Members</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-gray-700">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Team</th>
                <th className="py-3 px-4 text-left">Role</th>
                <th className="py-3 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member._id} className="border-b hover:bg-gray-100">
                  <td className="py-3 px-4">{member.userId?.name}</td>
                  <td className="py-3 px-4">{member.userId?.email}</td>
                  <td className="py-3 px-4">
                    {member.teamId ? member.teamId.name : "No team assigned"}
                  </td>
                  <td className="py-3 px-4">
      {member.role === "Lead" ? (
        member.role
      ) : (
        <select
          value={member.role}
          onChange={(e) => handleRoleChange(member._id, e.target.value)}
          className="border rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Member">Member</option>
          <option value="Lead">Lead</option>
        </select>
      )}
    </td>
                 
                  <td className="py-3 px-4 text-center">
                  <button
                    // onClick={() => deleteLead(member._id)}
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
    </div>
  );
};

export default SocietyMember;