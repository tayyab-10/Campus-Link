import { message, Modal, Spin, Empty } from "antd";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete, AiOutlineTeam, AiOutlineUser } from "react-icons/ai";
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
import { getSelectedSociety } from "../../../Utils/societyStorage";

const SocietyMember = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  const { user, error: userError } = useSelector((state) => state.User);
  const { societies, error: societyError, loading: societyLoading } = useSelector(
    (state) => state.GetSocieties
  );
  const {
    members: fetchedMembers,
    filteredMembers: fetchedLeads,
    loading: membersLoading,
    error: membersError,
  } = useSelector((state) => state.GetSocietyMembers);
  const { teams, loading: teamsLoading, error: teamsError } = useSelector((state) => state.CreateTeams);
  // Error handling for all error slices
  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      message.error(errorMessage);
    }
  }, [userError]);

  useEffect(() => {
    if (teamsError) {
      const errorMessage = typeof teamsError === "string" ? teamsError : teamsError.message || "Something went wrong (teams)";
      message.error(errorMessage);
    }
  }, [teamsError]);

  const [members, setMembers] = useState([]);
  const [leads, setLeads] = useState([]);
  const [allTeams, setAllTeams] = useState([]);

  const societyId = getSelectedSociety();

  // Handle errors
  useEffect(() => {
    const error = societyError || membersError;
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [dispatch, societyError, membersError]);

  // Fetch user societies
  useEffect(() => {
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user]);

  // Fetch society members, teams, and leads
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
          if (societyId) {
            await Promise.all([
              dispatch(getSocietyMembers(societyId)),
              dispatch(GetAllSocietyTeams(societyId)),
              dispatch(getSocietyMembers(societyId, "Lead")),
            ]);
          } else {
            message.warning("Society ID is not available.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dispatch, societies]);

  // Update state when fetched data changes
  useEffect(() => {
    if (fetchedMembers) setMembers(fetchedMembers);
    if (fetchedLeads) setLeads(fetchedLeads);
    if (teams) setAllTeams(teams);
  }, [fetchedMembers, fetchedLeads, teams]);

  // Handle assigning a team to a lead
  const handleAssignTeam = async (leadId, teamId) => {
    if (!teamId) {
      message.warning("Please select a valid team.");
      return;
    }
    try {
      setLoading(true);
      const role = "lead";
      await dispatch(updateLeadWithTeamId(leadId, teamId, role));

      setLeads((prevLeads) =>
        prevLeads.map((lead) =>
          lead._id === leadId
            ? { ...lead, team: allTeams.find((team) => team._id === teamId) }
            : lead
        )
      );
      message.success("Team assigned successfully!");
    } catch (error) {
      message.error("Failed to assign team");
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      setLoading(true);
      await dispatch(updateMemberRole(id, newRole));
        if (societyId) {
          await dispatch(getSocietyMembers(societyId, "Lead"));
        }
      message.success("Role updated successfully!");
    } catch (error) {
      message.error("Failed to update role");
    } finally {
      setLoading(false);
    }
  };

  const showDeleteConfirm = (memberId, type) => {
    setMemberToDelete({ id: memberId, type });
    setConfirmModalVisible(true);
  };

  const handleDeleteConfirm = () => {
    if (memberToDelete) {
      if (memberToDelete.type === "leads") {
        setLeads((prev) => prev.filter((l) => l._id !== memberToDelete.id));
      } else {
        setMembers((prev) => prev.filter((m) => m._id !== memberToDelete.id));
      }
      message.success("Member removed successfully");
    }
    setConfirmModalVisible(false);
  };

  const renderCardLayout = (data, type) => (
    <div className="grid gap-4 sm:hidden">
      {data.length === 0 ? (
        <Empty
          description={`No ${type} found`}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      ) : (
        data.map((person) => (
          <div
            key={person._id}
            className="bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition"
          >
            <div className="flex items-start space-x-3">
              <div className="bg-blue-100 p-2 rounded-full">
                {type === "leads" ? (
                  <AiOutlineTeam className="text-blue-600" size={18} />
                ) : (
                  <AiOutlineUser className="text-gray-600" size={18} />
                )}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-lg">{person.userId?.name}</div>
                <div className="text-gray-500 text-sm">{person.userId?.email}</div>

                {type === "leads" ? (
                  <div className="mt-3">
                    {person.teamId ? (
                      <div className="flex items-center">
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                          {person.teamId.name}
                        </span>
                      </div>
                    ) : (
                      <select
                        onChange={(e) => handleAssignTeam(person._id, e.target.value)}
                        className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        disabled={loading}
                      >
                        <option value="">Assign a Team</option>
                        {allTeams.map((team) => (
                          <option key={team._id} value={team._id}>
                            {team.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="mt-3 text-sm">
                      <span className="font-medium">Team: </span>
                      {person.teamId ? (
                        <span className="text-blue-600">{person.teamId.name}</span>
                      ) : (
                        "No team assigned"
                      )}
                    </div>
                    <div className="mt-2">
                      {person.role === "Lead" ? (
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                          Lead
                        </span>
                      ) : (
                        <select
                          value={person.role}
                          onChange={(e) => handleRoleChange(person._id, e.target.value)}
                          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          disabled={loading}
                        >
                          <option value="Member">Member</option>
                          <option value="Lead">Lead</option>
                        </select>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="flex justify-end mt-3">
              <button
                className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50"
                onClick={() => showDeleteConfirm(person._id, type)}
                disabled={loading}
              >
                <AiOutlineDelete size={18} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderTableLayout = (data, type) => (
    <div className="hidden sm:block overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Email
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Team
            </th>
            {type === "members" && (
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
            )}
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.length === 0 ? (
            <tr>
              <td colSpan={type === "members" ? 5 : 4} className="px-6 py-4 text-center">
                <Empty
                  description={`No ${type} found`}
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              </td>
            </tr>
          ) : (
            data.map((person) => (
              <tr key={person._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                      {type === "leads" ? (
                        <AiOutlineTeam className="text-blue-600" size={16} />
                      ) : (
                        <AiOutlineUser className="text-gray-600" size={16} />
                      )}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {person.userId?.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {person.userId?.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {type === "leads" ? (
                    person.teamId ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {person.teamId.name}
                      </span>
                    ) : (
                      <select
                        onChange={(e) => handleAssignTeam(person._id, e.target.value)}
                        className="border rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        disabled={loading}
                      >
                        <option value="">Assign a Team</option>
                        {allTeams.map((team) => (
                          <option key={team._id} value={team._id}>
                            {team.name}
                          </option>
                        ))}
                      </select>
                    )
                  ) : person.teamId ? (
                    <span className="text-blue-600">{person.teamId.name}</span>
                  ) : (
                    "No team assigned"
                  )}
                </td>
                {type === "members" && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    {person.role === "Lead" ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Lead
                      </span>
                    ) : (
                      <select
                        value={person.role}
                        onChange={(e) => handleRoleChange(person._id, e.target.value)}
                        className="border rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        disabled={loading}
                      >
                        <option value="Member">Member</option>
                        <option value="Lead">Lead</option>
                      </select>
                    )}
                  </td>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-50"
                    onClick={() => showDeleteConfirm(person._id, type)}
                    disabled={loading}
                  >
                    <AiOutlineDelete size={18} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="p-4 sm:p-8 bg-gray-50 min-h-screen font-sans">
      <Spin spinning={loading || societyLoading || membersLoading || teamsLoading}>
        <div className="max-w-7xl mx-auto">
          <div className="bg-white shadow rounded-lg p-6 mb-8 border border-gray-200">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Society Member Management
            </h1>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Manage society members, assign leads, and organize teams efficiently.
            </p>
          </div>

          {/* Leads Section */}
          <div className="bg-white shadow rounded-lg p-4 sm:p-6 mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center">
                <AiOutlineTeam className="mr-2 text-blue-600" />
                Leads
              </h2>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {leads.length} {leads.length === 1 ? "Lead" : "Leads"}
              </span>
            </div>
            {renderCardLayout(leads, "leads")}
            {renderTableLayout(leads, "leads")}
          </div>

          {/* Members Section */}
          <div className="bg-white shadow rounded-lg p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center">
                <AiOutlineUser className="mr-2 text-gray-600" />
                Members
              </h2>
              <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {members.length} {members.length === 1 ? "Member" : "Members"}
              </span>
            </div>
            {renderCardLayout(members, "members")}
            {renderTableLayout(members, "members")}
          </div>
        </div>
      </Spin>

      {/* Confirmation Modal */}
      <Modal
        title="Confirm Removal"
        visible={confirmModalVisible}
        onOk={handleDeleteConfirm}
        onCancel={() => setConfirmModalVisible(false)}
        okText="Remove"
        okButtonProps={{ danger: true }}
      >
        <p>Are you sure you want to remove this member?</p>
        <p className="text-sm text-gray-500 mt-2">
          This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
};

export default SocietyMember;