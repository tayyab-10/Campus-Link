import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Modal, Button, Select, DatePicker, Input, message } from "antd"; 
import {GetMembersOfTeam } from "../../../Actions/TeamActions"; 
import {createTask } from "../../../Actions/TaskActions";
import { clearError } from "../../../Actions/formActions";
import { getUserSocieties } from "../../../Actions/societyactions";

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

  // Error handling and society fetch
  useEffect(() => {
    if (error) {
      message.error("Some error has occurred");
      dispatch(clearError());
    }
    if (user && user._id) {
      dispatch(getUserSocieties(user._id));
    }
  }, [error, dispatch, user]);

  // Fetch members of the team
  useEffect(() => {
    if (societies && societies.length > 0) {
      const teamId = societies[0]?.teamId?._id;
      if (teamId) {
        dispatch(GetMembersOfTeam(teamId));
      } else {
        message.error("No team found for the selected society");
      }
    }
  }, [societies, dispatch]);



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

    const payload = {
      teamId: "teamId_placeholder",
      assignedMembers: [selectedMember._id],
      assignedBy: "currentUserId_placeholder",
      ...taskDetails,
    };

    dispatch(createTask(payload));
    handleCloseModal();
    message.success("Task assigned successfully!");
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 min-h-screen p-6">
       <h1 className="text-4xl font-extrabold text-center text-white mb-8">
        Assign Tasks to Team Members
      </h1>
      {loading ? (
        <div className="text-center text-gray-500">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team?.map((memberObj) => {
            const member = memberObj.userId;
            return (
              <div
                key={member._id}
                   className="bg-white/30 backdrop-blur-md rounded-lg shadow-lg p-6 flex flex-col items-center transition-transform transform hover:-translate-y-2"
              >
                {/* Avatar */}
                <div className="w-24 h-24 bg-gray-200 rounded-full overflow-hidden mb-6 shadow-md border-4 border-white">
                  <img
                    src={member.avatar?.url || "https://via.placeholder.com/150"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Member Details */}
                <h2 className="text-2xl font-semibold text-white mb-2">
                  {member.name}
                </h2>
                <p className="text-sm text-gray-300 italic mb-4">
                  {memberObj.role || "Member"}
                </p>

                <button
                  className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all"
                  onClick={() => handleOpenModal(member)}
                >
                  Assign Task
                </button>
              </div>
            );
          })}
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
            onChange={(date, dateString) =>
              handleInputChange("deadline", dateString)
            }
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
