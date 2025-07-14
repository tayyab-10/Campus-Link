import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import ProfileHeader from "../Reuseable Components/UserProfileHeader";
import TaskList from "../Reuseable Components/TaskList";
import SocietiesList from "../Reuseable Components/SocietyList";
import EventList from "../Reuseable Components/EventsList";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import { Button, message } from "antd";
import {
  getAllSocietyEvents,
  getuserRegisteredEvent,
  RegisterEvent,
} from "../../Actions/EventAction";
import ReusableProfile from "../ReusableProfile/ReusableProfile";
import { GetUserTasks, uploadTaskFile } from "../../Actions/TaskActions";

const UserProfile = () => {
  const dispatch = useDispatch();
  const [selectedTask, setSelectedTask] = useState(null);  
  const [attachments, setAttachments] = useState([]);    




  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { user } = useSelector((state) => state.User);
  const { events } = useSelector((state) => state.getuserEvents);
  const { events: UserRegisteredEvents } = useSelector(
    (state) => state.GetuserREgisterEvents
  );
  const { userTasks } = useSelector((state) => state.GetUserTask);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user, error]);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (user && societies) {
      const societyId = societies[0]?.societyId?._id;
      dispatch(getAllSocietyEvents(societyId));
      dispatch(getuserRegisteredEvent(user._id));
      dispatch(GetUserTasks(user._id));
    }
  }, [dispatch, user, error, societies]);

  const handleRegisterEvent = async (event) => {
    try {
      const result = await dispatch(RegisterEvent(event._id));
      if (result?.success) {
        message.success("Successfully registered for the event!");
        dispatch(getuserRegisteredEvent(user._id));
      } else {
        message.error(result?.message || "Failed to register for the event.");
      }
    } catch (err) {
      message.error("An error occurred while registering for the event.");
    }
  };

  const handleUploadSubmit = async () => {
  if (!attachments.length) return message.warning("Please select a file to upload.");

  const formData = new FormData();
  formData.append("userTasks", attachments[0]);

  try {
    await dispatch(uploadTaskFile(selectedTask._id, formData));
    message.success("Document uploaded successfully!");
    setSelectedTask(false);
  } catch (err) {
    message.error("Upload failed.");
  }
};


  const TopBar = () => (
    <ProfileHeader
      name={user?.name}
      department="University of Engineering and Technology, Lahore"
      imageSrc={user?.avatar?.url}
    />
  );

  const MiddleComp = () => (
  <div className="px-4 sm:px-6">
    <div className="w-full mb-6">
      <div className="flex flex-col md:flex-row justify-between gap-4 sm:gap-6">
        <TaskList title="TO DO" tasks={userTasks} onTaskClick={setSelectedTask} />
      </div>
    </div>
    <div className="w-full mb-6">
      {loading ? (
        <p className="text-center text-gray-500">Loading societies...</p>
      ) : (
        <SocietiesList societies={societies} />
      )}
    </div>
  </div>
);


  const now = new Date();

  const upcomingEvents = events?.filter((event) => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate >= now;
  });

  const BottomComp = () => (
    <div className="w-full bg-gray-100 rounded-lg p-4 sm:p-6 mb-6">
      <h4 className="text-lg font-medium mb-4 text-gray-400">
        Upcoming Events
      </h4>
      {upcomingEvents && upcomingEvents.length > 0 ? (
        <div>
          {upcomingEvents.map((event, index) => (
            <div
              key={index}
              className="mb-6 flex flex-col sm:flex-row sm:items-center sm:space-x-4"
            >
              {/* Event Card */}
              <div className="flex-grow">
                <EventList
                  events={[event]}
                  societies={societies}
                  onEventClick={(e) => console.log("Event clicked:", e)}
                />
              </div>

              {/* Register Button or Registered Text */}
              {UserRegisteredEvents?.some((e) => e._id === event._id) ? (
                <span className="mt-2 sm:mt-0 px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full border border-green-500 shadow-md">
                  ✔ Registered
                </span>
              ) : (
                <button
                  onClick={() => handleRegisterEvent(event)}
                  className="mt-2 sm:mt-0 px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition duration-200 ease-in-out text-sm sm:text-base"
                >
                  Register Event
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
          <span className="material-icons text-gray-400">event_busy</span>
          <span>No upcoming events available.</span>
        </p>
      )}
    </div>
  );

  const TaskDetailsModal = ({ task, onClose }) => {
  const handleFileChange = (e) => setAttachments(e.target.files[0]);

  const handleUpload = () => {
    if (attachments) {
      console.log("Uploading file:", attachments); // Add your upload logic
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-11/12 sm:w-1/2 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
        <h2 className="text-xl font-semibold mb-2">{task.title}</h2>
        <p className="text-gray-600 mb-4">{task.description}</p>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Upload Attachment</label>
          <input type="file" onChange={handleFileChange} />
          {attachments && (
            <button
              onClick={handleUpload}
              className="mt-2 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
            >
              Upload
            </button>
          )}
        </div>
      </div>
    </div>
  );
};


  return (
    <div className="flex flex-col sm:flex-row bg-gray-100 min-h-screen">
      <div className="w-full sm:w-64 sm:h-screen">
        <Sidebar />
      </div>
      <div className="flex-1 p-4 sm:p-6">
        <ReusableProfile
          TopBar={TopBar}
          MiddleComp={MiddleComp}
          BottomComp={BottomComp}
        />
      {selectedTask && (
  <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-40 backdrop-blur-sm">
    <div className="relative w-full sm:w-[450px] bg-white h-full shadow-2xl transform transition-transform duration-300 ease-in-out rounded-l-xl border-l">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b">
        <h2 className="text-xl font-semibold text-gray-800">{selectedTask.title}</h2>
        <button
          onClick={() => {
            setSelectedTask(null);
            setAttachments([]);
          }}
          className="text-gray-500 hover:text-gray-800 text-2xl"
        >
          &times;
        </button>
      </div>

      {/* Body */}
      <div className="p-5 overflow-y-auto h-[calc(100%-65px)] custom-scrollbar space-y-6">
        {/* Description */}
        <div>
          <p className="text-sm text-gray-600 whitespace-pre-line">
            {selectedTask.description}
          </p>
        </div>

        {/* Status */}
        <div>
          <span className="text-sm text-gray-500 font-medium">Status: </span>
          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-md capitalize">
            {selectedTask.status}
          </span>
        </div>

        {/* File Upload */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Upload Attachments</label>
          <input
            type="file"
            multiple
            onChange={(e) => {
              const newFiles = Array.from(e.target.files);
              setAttachments((prev) => [...prev, ...newFiles]);
            }}
            className="w-full text-sm border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>

        {/* Attachment Previews */}
        {attachments.length > 0 && (
          <div className="space-y-4">
            {attachments.map((file, index) => (
              <div
                key={index}
                className="relative border border-gray-200 rounded-lg p-4 bg-gray-50 shadow-inner"
              >
                <div className="flex justify-between items-center mb-3">
                  <p className="text-sm font-medium text-gray-700 truncate">{file.name}</p>
                  <div className="space-x-2">
                    <button
                      onClick={() =>
                        setAttachments((prev) => prev.filter((_, i) => i !== index))
                      }
                      className="text-red-500 text-xs hover:underline"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => {
                        const url = URL.createObjectURL(file);
                        window.open(url, "_blank");
                      }}
                      className="text-blue-500 text-xs hover:underline"
                    >
                      Maximize
                    </button>
                  </div>
                </div>

                <div className="rounded overflow-hidden">
                  {file.type.startsWith("image/") ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-md"
                    />
                  ) : (
                    <div className="text-xs text-gray-500 italic">No preview available</div>
                  )}
                </div>
              </div>
            ))}
            <Button
  type="primary"
  className="w-full mt-4"
  onClick={handleUploadSubmit}
  disabled={!attachments.length}
>
  Submit Files
</Button>
          </div>
        )}
      </div>
    </div>
  </div>
)}

      </div>
    </div>
  );
};

export default UserProfile;