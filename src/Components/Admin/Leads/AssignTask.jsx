import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Modal, Button, Select, DatePicker, Input, message } from "antd";
import { CheckCircleOutlined, ClockCircleOutlined } from "@ant-design/icons";
import moment from "moment";
import { GetMembersOfTeam } from "../../../Actions/TeamActions";
import { createTask, GetTeamTasks } from "../../../Actions/TaskActions";
import { clearError } from "../../../Actions/formActions";
import { getUserSocieties } from "../../../Actions/societyactions";
import UserOptions from "./SpeedDial";

const AssignTasks = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [taskDetails, setTaskDetails] = useState({
    title: "",
    description: "",
    deadline: null,
    priority: "low",
    status: "pending",
  });

  const dispatch = useDispatch();
  const { team, loading, error } = useSelector((state) => state.getTeamMembers);
  const { societies } = useSelector((state) => state.GetSocieties);
  const { user } = useSelector((state) => state.User);
  const { teamTasks } = useSelector((state) => state.GetTeamTasks);

  const [taskCounts, setTaskCounts] = useState({
    pending: 0,
    completed: 0,
    inprogress:0
  });

  // Fetch user societies and handle errors
  useEffect(() => {
    if (error) {
      message.error("Some error has occurred");
      dispatch(clearError());
    }
    if (user && user._id) {
      dispatch(getUserSocieties(user._id));
    }
  }, [error, dispatch, user]);

  // Fetch team members and tasks
  useEffect(() => {
    if (societies && societies.length > 0) {
      const teamId = societies[0]?.teamId?._id;
      if (teamId) {
        dispatch(GetMembersOfTeam(teamId));
        dispatch(GetTeamTasks(teamId));
      } else {
        message.error("No team found for the selected society");
      }
    }
  }, [societies, dispatch]);
  // Update task counts dynamically
  useEffect(() => {
    if (teamTasks && user) {
      const pendingTasks =teamTasks?.filter(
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

      setTaskCounts({ pending: pendingTasks, completed: completedTasks,inprogress:inProgressTasks });
    }
  }, [teamTasks, user]);

  const handleOpenModal = (member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTaskDetails({
      title: "",
      description: "",
      deadline: null,
      priority: "low",
      status: "pending",
    });
  };

  const handleInputChange = (field, value) => {
    setTaskDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTaskSubmit = () => {
    if (!taskDetails.title || !taskDetails.description) {
      message.error("Title and Description are required.");
      return;
    }

    const teamId = societies[0]?.teamId?._id;
    const userId = user?._id;

    if (!teamId || !userId) {
      message.error("Team ID or User ID is missing.");
      return;
    }

    const formData = {
      assignedMembers: [selectedMember._id],
      assignedBy: userId,
      ...taskDetails,
      deadline: moment(taskDetails.deadline).toISOString(),
    };

    dispatch(createTask(teamId, userId, formData));
    handleCloseModal();
    message.success("Task assigned successfully!");
  };

  const getMemberTaskCount = (memberId, status) => {
    if (!teamTasks || !Array.isArray(teamTasks)) {
      return 0;
    }
    const count = teamTasks.filter((task) => {
      const isAssigned = task.assignedMembers.some((member) => {
        return member._id === memberId;
      });
      return isAssigned && task.status === status;
    }).length;

    return count;
  };
  
  return (
    <div className="bg-gradient-to-r min-h-screen p-6">
      <UserOptions/>
      <h1 className="text-3xl font-bold text-center text-black mb-8">
        Assign Tasks to Team Members
      </h1>
      {loading ? (
        <div className="text-center text-gray-200">Loading...</div>
      ) : (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-gray-100 text-gray-700 uppercase text-sm">
                <th className="px-6 py-3 text-left">Avatar</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Role</th>
                <th className="px-6 py-3 text-center">Pending Tasks</th>
                <th className="px-6 py-3 text-center">In progress Tasks</th>
                <th className="px-6 py-3 text-center">Completed Tasks</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {team?.map((memberObj, index) => {
                const member = memberObj.userId;
                const pendingCount = getMemberTaskCount(member._id, "pending");
                const completedCount = getMemberTaskCount(
                  member._id,
                  "completed"
                );
                const inprogresscount = getMemberTaskCount(
                  member._id,
                  "in progress"
                );

                return (
                  <tr
                    key={member._id}
                    className={`border-t ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <img
                        src={member?.avatar?.url || "https://via.placeholder.com/150"}
                        alt={member.name}
                        className="w-10 h-10 rounded-full"
                      />
                    </td>
                    <td className="px-6 py-4 text-gray-800">{member.name}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {memberObj.role || "Member"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <ClockCircleOutlined className="text-yellow-500 mr-2" />
                      {pendingCount}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CheckCircleOutlined className="text-green-500 mr-2" />
                      {inprogresscount}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CheckCircleOutlined className="text-green-500 mr-2" />
                      {completedCount}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                        onClick={() => handleOpenModal(member)}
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
      )}

      <Modal
        title={`Assign Task to ${selectedMember?.name}`}
        visible={isModalOpen}
        onCancel={handleCloseModal}
        footer={null}
        centered
      >
        <div className="flex flex-col gap-4">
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
            style={{ width: "100%" }}
          />
          <Select
            value={taskDetails.priority}
            onChange={(value) => handleInputChange("priority", value)}
            options={[
              { label: "Low", value: "low" },
              { label: "Medium", value: "medium" },
              { label: "High", value: "high" },
            ]}
            style={{ width: "100%" }}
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
            style={{ width: "100%" }}
          />
          <Button
            type="primary"
            block
            onClick={handleTaskSubmit}
            className="mt-2"
          >
            Submit Task
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default AssignTasks;
