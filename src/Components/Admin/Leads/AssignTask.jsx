import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Modal, Button, Select, DatePicker, Input, message, List, Typography } from "antd";
import { CheckCircleOutlined, ClockCircleOutlined, FileOutlined } from "@ant-design/icons";
import moment from "moment";
import { createTask, GetTeamTasks } from "../../../Actions/TaskActions";
import { GetAllSocietyTeams, getAllTeams, GetMembersOfTeam, getMembersofTeambyId } from "../../../Actions/TeamActions";
import { getAvailableTeamId, getSelectedSociety } from "../../../Utils/societyStorage";
import { getSocietyMembers } from "../../../Actions/societyactions";

const { Text } = Typography;

const AssignTasks = () => {
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskDetails, setTaskDetails] = useState({
    title: "",
    description: "",
    deadline: null,
    priority: "low",
    status: "pending",
  });


  const dispatch = useDispatch();
  const { teamMembers, loading } = useSelector((state) => state.getTeamMembers);
  // Removed societies selector as society search bar is not needed
  const { user } = useSelector((state) => state.User);
  // Get society members from the store
  const { members: societyMembers, filteredMembers } = useSelector((state) => state.GetSocietyMembers || {});
  const { teamTasks } = useSelector((state) => state.GetTeamTasks);

  const [taskCounts, setTaskCounts] = useState({
    pending: 0,
    completed: 0,
    inprogress: 0,
  });

  
  // Find the logged-in user's role in the societyMembers array
  const mySocietyMember = societyMembers?.find(m => m.userId?._id === user?._id);
  const mySocietyRole = mySocietyMember?.role;
  
  // Determine teamId based on society role
  const teamId = getAvailableTeamId();
  const SocietyId = getSelectedSociety();
  
  // Always fetch society members when SocietyId changes (ensures reload always fetches)
  useEffect(() => {
    if (SocietyId) {
      dispatch(getSocietyMembers(SocietyId));
    }
  }, [SocietyId, dispatch]);

  // Fetch filtered leads for admin, or team members for others
  useEffect(() => {
    if (mySocietyRole === 'admin') {
      dispatch(getSocietyMembers(SocietyId, 'lead'));
    } else {
      dispatch(getMembersofTeambyId(teamId));
    }
  }, [mySocietyRole, SocietyId, teamId, dispatch]);
  
  const leads = mySocietyRole === 'admin' ? filteredMembers || [] : [];

  // Fetch team members for selected team (admin) or current team (lead)
  useEffect(() => {
    if (teamId) {
      dispatch({ type: 'GET_TEAM_MEMBERS_REQUEST', payload: teamId });
      dispatch(GetTeamTasks(teamId));
    }
  }, [teamId, dispatch]);

  // For leads, keep current task count logic
  useEffect(() => {
    if (teamTasks && user && user.role !== 'admin') {
      const pendingTasks = teamTasks.filter(
        (task) =>
          task.assignedMembers.some((member) => member._id === user._id) &&
          task.status === "pending"
      ).length;
      const completedTasks = teamTasks.filter(
        (task) =>
          task.assignedMembers.some((member) => member._id === user._id) &&
          task.status === "completed"
      ).length;
      const inProgressTasks = teamTasks.filter(
        (task) =>
          task.assignedMembers.some((member) => member._id === user._id) &&
          task.status === "in progress"
      ).length;

      setTaskCounts({
        pending: pendingTasks,
        completed: completedTasks,
        inprogress: inProgressTasks,
      });
    }
  }, [teamTasks, user]);

  const handleOpenAssignModal = (member) => {
    setSelectedMember(member);
    setIsAssignModalOpen(true);
  };

  const handleCloseAssignModal = () => {
    setIsAssignModalOpen(false);
    setTaskDetails({
      title: "",
      description: "",
      deadline: null,
      priority: "low",
      status: "pending",
    });
  };

  const handleOpenDetailsModal = (task) => {
    setSelectedTask(task);
    setIsDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedTask(null);
  };

  const handleInputChange = (field, value) => {
    setTaskDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTaskSubmit = async () => {
    if (!taskDetails.title || !taskDetails.description) {
      message.error("Title and Description are required.");
      return;
    }

    const userId = user?._id;
    let assignTeamId = teamId;

    // If admin, get the selected lead's teamId from filteredMembers
    if (mySocietyRole === 'admin') {
      // Find the selected lead in filteredMembers
      const leadMember = filteredMembers?.find(m => m.userId?._id === selectedMember._id);
      if (!leadMember || !leadMember.teamId || !leadMember.teamId._id) {
        message.error("Selected lead does not have a team assigned.");
        return;
      }
      assignTeamId = leadMember.teamId._id;
    }

    if (!assignTeamId || !userId) {
      message.error("Team ID or User ID is missing.");
      return;
    }

    const formData = {
      assignedMembers: [selectedMember._id],
      assignedBy: userId,
      ...taskDetails,
      deadline: moment(taskDetails.deadline).toISOString(),
    };

    await dispatch(createTask(assignTeamId, userId, formData));
    await dispatch(GetTeamTasks(assignTeamId)); // Real-time update

    handleCloseAssignModal();
    message.success("Task assigned successfully!");
  };

  const getMemberTaskCount = (memberId, status) => {
    return teamTasks?.filter(
      (task) =>
        task.assignedMembers.some((member) => member._id === memberId) &&
        task.status === status
    ).length || 0;
  };


  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 px-4 sm:px-6 py-6">
      <h1 className="text-xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
        {mySocietyRole === 'admin' ? 'Assign Tasks to Team Leads' : 'Assign Tasks to Team Members'}
      </h1>

  {loading ? (
        <div className="text-center text-gray-600">Loading...</div>
      ) : (
        <>
          {/* Team Members/Leads Section */}
          <div className="bg-white rounded-lg shadow-md mb-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h7"
                  />
                </svg>
                <h2 className="text-xl font-bold text-gray-800">{user?.role === 'admin' ? 'Team Leads' : 'Team Members'}</h2>
              </div>
            </div>
            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 uppercase text-xs">
                    <th className="px-4 py-3 text-left">Avatar</th>
                    <th className="px-4 py-3 text-left">Name</th>
                    <th className="px-4 py-3 text-left">Role</th>
                    <th className="px-4 py-3 text-center">Pending</th>
                    <th className="px-4 py-3 text-center">In Progress</th>
                    <th className="px-4 py-3 text-center">Completed</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(mySocietyRole === 'admin' ? leads : teamMembers?.filter((memberObj) => memberObj.role !== "lead"))?.map((memberObj, index) => {
                    const member = memberObj.userId;
                    return (
                      <tr
                        key={member._id}
                        className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"} border-t`}
                      >
                        <td className="px-4 py-3">
                          <img
                            src={member?.avatar?.url || "https://via.placeholder.com/150"}
                            alt={member?.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        </td>
                        <td className="px-4 py-3 text-gray-800">{member?.name}</td>
                        <td className="px-4 py-3 text-gray-600">{memberObj.role || (user?.role === 'admin' ? 'Lead' : 'Member')}</td>
                        <td className="px-4 py-3 text-center">
                          <ClockCircleOutlined className="text-yellow-500 mr-1" />
                          {getMemberTaskCount(member._id, "pending")}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <CheckCircleOutlined className="text-blue-500 mr-1" />
                          {getMemberTaskCount(member._id, "in progress")}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <CheckCircleOutlined className="text-green-500 mr-1" />
                          {getMemberTaskCount(member._id, "completed")}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            className="bg-blue-500 text-white text-sm px-3 py-2 rounded-md hover:bg-blue-600 transition"
                            onClick={() => handleOpenAssignModal(member)}
                          >
                            Assign Task
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="sm:hidden space-y-4 p-4">
              {(mySocietyRole === 'admin' ? leads : teamMembers?.filter((memberObj) => memberObj.role !== "lead"))?.map((memberObj, index) => {
                const member = memberObj.userId;
                return (
                  <div
                    key={member._id}
                    className="bg-white border rounded-lg p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={member?.avatar?.url || "https://via.placeholder.com/150"}
                        alt={member?.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
                        <p className="text-gray-600 text-sm">{memberObj.role || (user?.role === 'admin' ? 'Lead' : 'Member')}</p>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-xs text-gray-500">Pending</p>
                        <p className="text-sm font-medium">
                          <ClockCircleOutlined className="text-yellow-500 mr-1" />
                          {getMemberTaskCount(member._id, "pending")}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">In Progress</p>
                        <p className="text-sm font-medium">
                          <CheckCircleOutlined className="text-blue-500 mr-1" />
                          {getMemberTaskCount(member._id, "in progress")}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Completed</p>
                        <p className="text-sm font-medium">
                          <CheckCircleOutlined className="text-green-500 mr-1" />
                          {getMemberTaskCount(member._id, "completed")}
                        </p>
                      </div>
                    </div>
                    <button
                      className="mt-4 w-32 mx-auto bg-blue-500 text-white text-sm py-2 rounded-md hover:bg-blue-600 transition block"
                      onClick={() => handleOpenAssignModal(member)}
                    >
                      Assign Task
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tasks Section */}
          <div className="bg-white rounded-lg shadow-md">
            {/* Header Section */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 2.25h6a.75.75 0 01.75.75v.75h1.5A1.5 1.5 0 0119.5 5.25v14.25a1.5 1.5 0 01-1.5 1.5H6a1.5 1.5 0 01-1.5-1.5V5.25A1.5 1.5 0 016 3.75h1.5V3a.75.75 0 01.75-.75zM9 3v.75h6V3H9z"
                  />
                </svg>
                <h2 className="text-xl font-bold text-gray-800">Team Tasks</h2>
              </div>
            </div>

            {/* Desktop Table View for Tasks */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 uppercase text-xs">
                    <th className="px-4 py-3 text-left">Title</th>
                    <th className="px-4 py-3 text-left">Assigned To</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Priority</th>
                    <th className="px-4 py-3 text-left">Deadline</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(mySocietyRole === 'admin'
                    ? teamTasks?.filter(task =>
                        task.assignedMembers.some(m => leads.some(lead => lead.userId._id === m._id))
                      )
                    : teamTasks.filter(task => task.assignedMembers.some(m => m._id !== user._id))
                  )?.map((task, index) => (
                    <tr
                      key={task._id}
                      className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"} border-t cursor-pointer hover:bg-gray-100`}
                      onClick={() => handleOpenDetailsModal(task)}
                    >
                      <td className="px-4 py-3 text-gray-800">{task.title}</td>
                      <td className="px-4 py-3 text-gray-600">
                        {task.assignedMembers.map((m) => m.name).join(", ")}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{task.status}</td>
                      <td className="px-4 py-3 text-gray-600">{task.priority}</td>
                      <td className="px-4 py-3 text-gray-600">
                        {task.deadline ? moment(task.deadline).format("DD-MM-YYYY") : "N/A"}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          className="bg-blue-500 text-white text-sm px-3 py-1 rounded-md hover:bg-blue-600 transition"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDetailsModal(task);
                          }}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View for Tasks */}
            <div className="sm:hidden space-y-4 p-4">
              {(mySocietyRole === 'admin'
                ? teamTasks?.filter(task =>
                    task.assignedMembers.some(m => leads.some(lead => lead.userId._id === m._id))
                  )
                : teamTasks
              )?.map((task) => (
                <div
                  key={task._id}
                  className="bg-white border rounded-lg p-4 shadow-sm cursor-pointer"
                  onClick={() => handleOpenDetailsModal(task)}
                >
                  <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
                  <p className="text-gray-600 text-sm">
                    <strong>Assigned To:</strong> {task.assignedMembers.map((m) => m.name).join(", ")}
                  </p>
                  <p className="text-gray-600 text-sm">
                    <strong>Status:</strong> {task.status}
                  </p>
                  <p className="text-gray-600 text-sm">
                    <strong>Priority:</strong> {task.priority}
                  </p>
                  <p className="text-gray-600 text-sm">
                    <strong>Deadline:</strong>{" "}
                    {task.deadline ? moment(task.deadline).format("DD-MM-YYYY") : "N/A"}
                  </p>
                  <button
                    className="mt-4 w-32 mx-auto bg-blue-500 text-white text-sm py-2 rounded-md hover:bg-blue-600 transition block"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDetailsModal(task);
                    }}
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Assign Task Modal */}
      <Modal
        title={`Assign Task to ${selectedMember?.name}`}
        open={isAssignModalOpen}
        onCancel={handleCloseAssignModal}
        footer={null}
        centered
        width="100%"
        className="sm:max-w-lg"
      >
        <div className="flex flex-col gap-4 p-2">
          <Input
            placeholder="Task Title"
            value={taskDetails.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
          />
          <Input.TextArea
            placeholder="Task Description"
            value={taskDetails.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            rows={4}
          />
          <DatePicker
            placeholder="Deadline"
            onChange={(date) => handleInputChange("deadline", date)}
            className="w-full"
          />
          <Select
            value={taskDetails.priority}
            onChange={(value) => handleInputChange("priority", value)}
            options={[
              { label: "Low", value: "low" },
              { label: "Medium", value: "medium" },
              { label: "High", value: "high" },
            ]}
            className="w-full"
          />
          <Select
            value={taskDetails.status}
            onChange={(value) => handleInputChange("status", value)}
            options={[
              { label: "Pending", value: "pending" },
              { label: "In Progress", value: "in progress" },
              { label: "Completed", value: "completed" },
              { label: "Closed", value: "closed" },
            ]}
            className="w-full"
          />
          <Button type="primary" block onClick={handleTaskSubmit}>
            Submit Task
          </Button>
        </div>
      </Modal>

      {/* Task Details Modal */}
      <Modal
        title="Task Details"
        open={isDetailsModalOpen}
        onCancel={handleCloseDetailsModal}
        footer={null}
        centered
        width="100%"
        className="sm:max-w-lg"
      >
        {selectedTask && (
          <div className="flex flex-col gap-4 p-2">
            <div>
              <Text strong>Title:</Text>
              <p>{selectedTask.title}</p>
            </div>
            <div>
              <Text strong>Description:</Text>
              <p>{selectedTask.description}</p>
            </div>
            <div>
              <Text strong>Assigned To:</Text>
              <p>{selectedTask.assignedMembers.map((m) => m.name).join(", ")}</p>
            </div>
            <div>
              <Text strong>Status:</Text>
              <p>{selectedTask.status}</p>
            </div>
            <div>
              <Text strong>Priority:</Text>
              <p>{selectedTask.priority}</p>
            </div>
            <div>
              <Text strong>Deadline:</Text>
              <p>
                {selectedTask.deadline
                  ? moment(selectedTask.deadline).format("DD-MM-YYYY")
                  : "N/A"}
              </p>
            </div>

            {/* Updated Attachments Display */}
            <div>
              <Text strong>Attachments:</Text>
              {selectedTask.attachments?.length > 0 ? (
                <List
                  dataSource={selectedTask.attachments}
                  renderItem={(attachment) => {
                    const filename = attachment.url.split("/").pop();
                    const isImage = /\.(jpg|jpeg|png|gif)$/i.test(attachment.url);
                    const isPDF = /\.pdf$/i.test(attachment.url);
                    const uploader = selectedTask.assignedMembers.find(
                      (member) => member._id === attachment.uploadedBy
                    );

                    return (
                      <List.Item className="flex flex-col space-y-2">
                        <div className="flex items-center gap-2">
                          <FileOutlined />
                          <a
                            href={attachment.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline truncate"
                          >
                            {filename}
                          </a>
                          <span className="text-sm text-gray-500 ml-auto">
                            {uploader?.name ? `by ${uploader.name}` : "Uploader unknown"} •{" "}
                            {moment(attachment.uploadedAt).format("DD-MM-YYYY HH:mm")}
                          </span>
                        </div>

                        {/* File preview */}
                        {isImage ? (
                          <img
                            src={attachment.url}
                            alt="Preview"
                            className="w-full rounded-md object-contain border max-h-64"
                          />
                        ) : isPDF ? (
                          <iframe
                            src={attachment.url}
                            className="w-full h-64 border rounded"
                            title={filename}
                          />
                        ) : (
                          <div className="text-sm text-gray-500 italic">
                            No preview available for this file type.
                          </div>
                        )}
                      </List.Item>
                    );
                  }}
                />
              ) : (
                <p>No attachments</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AssignTasks;