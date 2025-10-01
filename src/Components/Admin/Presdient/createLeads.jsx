import { message, Modal, Spin, Empty, Button, Input, Select, Tag } from "antd";
import React, { useEffect, useState } from "react";
import { 
  AiOutlineDelete, 
  AiOutlineTeam, 
  AiOutlineUser, 
  AiOutlinePlus,
  AiOutlineMail,
  AiOutlineUsergroupAdd
} from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import {
  clearError,
  getSocietyMembers,
  getUserSocieties,
  addBulkMembers,
} from "../../../Actions/societyactions";
import {
  updateLeadWithTeamId,
  updateMemberRole,
} from "../../../Actions/MemberAction";
import { GetAllSocietyTeams } from "../../../Actions/TeamActions";
import { getSelectedSociety } from "../../../Utils/societyStorage";

const { Option } = Select;
const { TextArea } = Input;

const SocietyMember = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [addMemberModalVisible, setAddMemberModalVisible] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  // Add member form state
  const [emails, setEmails] = useState('');
  const [role, setRole] = useState('member');
  const [newMembers, setNewMembers] = useState([]);
 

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
  const { teams, loading: teamsLoading, error: teamsError,totalteams} = useSelector((state) => state.CreateTeams);
  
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
    if (totalteams) setAllTeams(totalteams);
  }, [fetchedMembers, fetchedLeads, totalteams]);

  // Add Member Functions
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleAddMembers = () => {
    const emailList = emails
      .split(/[\n,;]/)
      .map(email => email.trim())
      .filter(email => email && isValidEmail(email));

    if (emailList.length === 0) {
      message.error('Please enter valid email addresses');
      return;
    }

    const membersToAdd = emailList.map(email => ({
      email,
      role,
      status: 'pending'
    }));

    setNewMembers([...newMembers, ...membersToAdd]);
    setEmails('');
    message.success(`${emailList.length} members added to list`);
  };

  const handleSubmitMembers = async () => {
    if (newMembers.length === 0) {
      message.warning('No members to add');
      return;
    }

    try {
      setLoading(true);
      // Dispatch and get the response
      const response = await dispatch(addBulkMembers(societyId, newMembers));
      // If using redux-thunk, response may be in response?.payload
      const res = response?.payload || response;
      console.log("Response from addBulkMembers:", res); 
      const invalids = res?.results?.invalidEmails;
      if (Array.isArray(invalids) && invalids.length > 0) {
        // Build error message
        const errorList = invalids.map(e => `${e.email}: ${e.error}`).join('\n');
        message.error(`Some emails failed to process:\n${errorList}`);
      } else {
        message.success(`${newMembers.length} members invited successfully!`);
        setNewMembers([]);
        setAddMemberModalVisible(false);
        // Refresh members list
        if (societyId) {
          await dispatch(getSocietyMembers(societyId));
        }
      }
    } catch (error) {
      message.error('Failed to add members. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const removeNewMember = (index) => {
    setNewMembers(newMembers.filter((_, i) => i !== index));
  };

  // Existing functions (unchanged)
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

  const [leadTeamSelection, setLeadTeamSelection] = useState({}); // { memberId: teamId }

  const handleTeamSelect = (memberId, teamId) => {
    setLeadTeamSelection((prev) => ({ ...prev, [memberId]: teamId }));
  };

  const handleRoleChange = async (id, newRole, teamId = null) => {
    try {
      setLoading(true);
      // Always send teamId if available
      await dispatch(updateMemberRole(id, newRole, teamId, "active"));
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

  // Stats for the header
  const totalMembers = members.length + leads.length;
  const activeMembers = members.filter(m => m.status === 'active').length + 
                       leads.filter(l => l.status === 'active').length;
  const pendingMembers = members.filter(m => m.status === 'pending').length + 
                        leads.filter(l => l.status === 'pending').length;

  const userSociety = societies?.find(soc => soc.societyId?._id === societyId);
  const userSocietyRole = userSociety?.role?.toLowerCase();

  // Helper to display role
  const getDisplayRole = (role) => {
    if (role === "admin") return "President";
    if (role === "vice-president") return "Vice President";
    if (role === "lead") return "Lead";
    if (role === "member") return "Member";
    return role?.charAt(0).toUpperCase() + role?.slice(1);
  };

  // Helper to check if user can change roles (replace all user.role checks)
  const canChangeRole = (userObj, person) => {
    // Only allow if user is admin/lead/president/vice-president in this society
    return ["admin", "president", "lead", "vice-president"].includes(userSocietyRole);
  };

  const renderCardLayout = (data, type) => (
    <div className="grid gap-4 sm:hidden">
      {data.length === 0 ? (
        <Empty
          description={`No ${type} found`}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      ) : (
        data.map((person) => {
          const displayRole = getDisplayRole(person.role || person.userId?.role);
          const canEditRole = canChangeRole(user, person);

          // Show team dropdown for both lead and member roles
          const showTeamDropdown = canEditRole && (person.role === "lead" || person.role === "member");

          return (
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
                  <div className="mt-1">
                    <Tag color={person.status === 'active' ? 'green' : person.status === 'pending' ? 'orange' : 'red'}>
                      {person.status}
                    </Tag>
                  </div>
                  <div className="mt-2 text-sm">
                    <span className="font-medium">Team: </span>
                    {person.teamId ? (
                      <span className="text-blue-600">{person.teamId.name}</span>
                    ) : (
                      "No team assigned"
                    )}
                  </div>
                  <div className="mt-2">
                    {/* Role display or dropdown */}
                    {canEditRole ? (
                      <>
                        <Select
                          value={person.role}
                          onChange={(newRole) => {
                            handleRoleChange(person._id, newRole, leadTeamSelection[person._id]);
                          }}
                          className="w-full"
                          disabled={loading}
                          size="small"
                        >
                          <Option value="member">Member</Option>
                          <Option value="lead">Lead</Option>
                          <Option value="vice-president">Vice President</Option>
                          <Option value="admin">President</Option>
                        </Select>
                        {/* Team dropdown for lead and member */}
                        {showTeamDropdown && (
                          <Select
                            value={leadTeamSelection[person._id] || ""}
                            onChange={(teamId) => {
                              handleTeamSelect(person._id, teamId);
                              handleRoleChange(person._id, person.role, teamId);
                            }}
                            className="w-full mt-2"
                            disabled={loading}
                            size="small"
                            placeholder="Assign Team"
                          >
                            <Option value="">Select Team</Option>
                            {allTeams.map((team) => (
                              <Option key={team._id} value={team._id}>
                                {team.name}
                              </Option>
                            ))}
                          </Select>
                        )}
                      </>
                    ) : (
                      <span className={
                        displayRole === "President"
                          ? "px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800"
                          : displayRole === "Vice President"
                          ? "px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800"
                          : "px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800"
                      }>
                        {displayRole}
                      </span>
                    )}
                  </div>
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
          );
        })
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
              Status
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Team
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Role
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-4 text-center">
                <Empty
                  description={`No ${type} found`}
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              </td>
            </tr>
          ) : (
            data.map((person) => {
              const displayRole = getDisplayRole(person.role || person.userId?.role);
              const canEditRole = canChangeRole(user, person);

              // Show team dropdown for both lead and member roles
              const showTeamDropdown = canEditRole && (person.role === "lead" || person.role === "member");

              return (
                <tr key={person._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <AiOutlineUser className="text-gray-600" size={16} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {person.userId?.name || 'Pending User'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {person.userId?.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Tag color={person.status === 'active' ? 'green' : person.status === 'pending' ? 'orange' : 'red'}>
                      {person.status}
                    </Tag>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {person.teamId ? (
                      <span className="text-blue-600">{person.teamId.name}</span>
                    ) : (
                      "No team assigned"
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {/* Show dropdown only if allowed, else show role */}
                    {canEditRole ? (
                      <>
                        <Select
                          value={person.role}
                          onChange={(newRole) => {
                            handleRoleChange(person._id, newRole, leadTeamSelection[person._id]);
                          }}
                          className="border rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          disabled={loading}
                          style={{ width: 120 }}
                        >
                          <Option value="member">Member</Option>
                          <Option value="lead">Lead</Option>
                          <Option value="vice-president">Vice President</Option>
                          <Option value="admin">President</Option>
                        </Select>
                        {/* Team dropdown for lead and member */}
                        {showTeamDropdown && (
                          <Select
                            value={leadTeamSelection[person._id] || ""}
                            onChange={(teamId) => {
                              handleTeamSelect(person._id, teamId);
                              handleRoleChange(person._id, person.role, teamId);
                            }}
                            className="w-full mt-2"
                            disabled={loading}
                            size="small"
                            placeholder="Assign Team"
                          >
                            <Option value="">Select Team</Option>
                            {allTeams.map((team) => (
                              <Option key={team._id} value={team._id}>
                                {team.name}
                              </Option>
                            ))}
                          </Select>
                        )}
                      </>
                    ) : (
                      <span className={
                        displayRole === "President"
                          ? "px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800"
                          : displayRole === "Vice President"
                          ? "px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800"
                          : "px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800"
                    }>
                      {displayRole}
                    </span>
                    )}
                  </td>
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
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="p-4 sm:p-8 bg-gray-50 min-h-screen font-sans">
      <Spin spinning={loading || societyLoading || membersLoading || teamsLoading}>
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header with Stats */}
          <div className="bg-white shadow rounded-lg p-6 mb-8 border border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                  Society Member Management
                </h1>
                <p className="text-gray-500 mt-2 text-sm sm:text-base">
                  Manage society members, assign leads, and organize teams efficiently.
                </p>
              </div>
              <Button
                type="primary"
                icon={<AiOutlineUsergroupAdd />}
                size="large"
                onClick={() => setAddMemberModalVisible(true)}
                className="mt-4 sm:mt-0"
              >
                Add Members
              </Button>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center">
                  <AiOutlineUser className="text-blue-600 text-2xl mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-blue-800">{totalMembers}</div>
                    <div className="text-blue-600 text-sm">Total Members</div>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center">
                  <AiOutlineTeam className="text-green-600 text-2xl mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-green-800">{activeMembers}</div>
                    <div className="text-green-600 text-sm">Active Members</div>
                  </div>
                </div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <div className="flex items-center">
                  <AiOutlineMail className="text-orange-600 text-2xl mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-orange-800">{pendingMembers}</div>
                    <div className="text-orange-600 text-sm">Pending Invitations</div>
                  </div>
                </div>
              </div>
            </div>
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

      {/* Add Member Modal */}
      <Modal
        title={
          <div className="flex items-center">
            <AiOutlineUsergroupAdd className="mr-2 text-blue-600" />
            Add New Members
          </div>
        }
        visible={addMemberModalVisible}
        onCancel={() => {
          setAddMemberModalVisible(false);
          setNewMembers([]);
          setEmails('');
        }}
        footer={[
          <Button key="cancel" onClick={() => setAddMemberModalVisible(false)}>
            Cancel
          </Button>,
          <Button 
            key="submit" 
            type="primary" 
            loading={loading}
            onClick={handleSubmitMembers}
            disabled={newMembers.length === 0}
          >
            Add {newMembers.length} Members
          </Button>,
        ]}
        width={600}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Addresses
            </label>
            <TextArea
              rows={4}
              placeholder="Enter email addresses separated by commas, semicolons, or new lines..."
              value={emails}
              onChange={(e) => setEmails(e.target.value)}
            />
            <p className="text-sm text-gray-500 mt-1">
              {emails.split(/[\n,;]/).filter(e => e.trim()).length} emails detected
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Default Role
            </label>
            <Select
              value={role}
              onChange={setRole}
              style={{ width: '100%' }}
            >
              <Option value="member">Member</Option>
              <Option value="lead">Team Lead</Option>
            </Select>
          </div>

          <Button
            icon={<AiOutlinePlus />}
            onClick={handleAddMembers}
            disabled={!emails.trim()}
            block
          >
            Add to Member List
          </Button>

          {newMembers.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Members to be Added ({newMembers.length})
              </label>
              <div className="border rounded-lg p-3 bg-gray-50 max-h-40 overflow-y-auto">
                {newMembers.map((member, index) => (
                  <div key={index} className="flex justify-between items-center py-1">
                    <span>
                      {member.email} 
                      <Tag color="blue" className="ml-2">
                        {member.role}
                      </Tag>
                    </span>
                    <Button
                      type="text"
                      danger
                      size="small"
                      icon={<AiOutlineDelete />}
                      onClick={() => removeNewMember(index)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Modal>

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