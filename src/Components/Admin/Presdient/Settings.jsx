import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { LoadUser, UpdateProfile } from "../../../Actions/userActions";
import { clearError, DeleteMemberFromSociety, getSocietyMembers, updateSociety } from "../../../Actions/societyactions";
import { updateEvent } from "../../../Actions/EventAction";
import { UPDATE_PASSWORD_RESET } from "../../../Constants/UserConstants";
import { useNavigate } from "react-router-dom";
import EventList from "../../Reuseable Components/EventsList";
import { AiOutlineDelete } from "react-icons/ai";

const AdminSettings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { societies } = useSelector((state) => state.GetSocieties);
  const { events } = useSelector((state) => state.getuserEvents);
  const { user } = useSelector((state) => state.User);
  const { error,loading, isUpdated } = useSelector((state) => state.UpdateUserProfile);
  const { members } = useSelector(
    (state) => state.GetSocietyMembers
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [updatedDate, setUpdatedDate] = useState("");
  const [updatedTime, setUpdatedTime] = useState("");
  const [updatedPlace, setUpdatedPlace] = useState("");
  const [selectedTab, setSelectedTab] = useState("profile");
  // const [eventTitle, setEventTitle] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
 
  const [avatar, setAvatar] = useState();
  const [avatarPreview, setAvatarPreview] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

const [SocietyName, setSocietyName] = useState("");
const [Societydescription, setSocietydescription] = useState("");
const [SocietyAvatar, setSocietyAvatar] = useState("");


const handleSocietyUpdate = (e) => {
  e.preventDefault();

  // Create a FormData object to include the name, description, and image
  const formData = new FormData();
  if (SocietyName) formData.append("name", SocietyName);
  if (Societydescription) formData.append("description", Societydescription);
  if (SocietyAvatar) formData.append("image", SocietyAvatar);

  if (societies) {
    const societyId = societies[0]?.societyId?._id; // Extract the society ID

    // Dispatch the update action with the FormData
    dispatch(updateSociety(societyId, formData));
    dispatch(getSocietyMembers(societyId))
  }
};


  const updateProfileSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      message.error("Passwords do not match!");
      return;
    }
    const myForm = new FormData();
    myForm.append("name", name);
    myForm.append("email", email);
    myForm.append("password", password);
    myForm.append("avatar", avatar);
    dispatch(UpdateProfile(myForm));
  };

  const now = new Date();

  const upcomingEvents = events?.filter((event) => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate >= now;
  });

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setUpdatedDate(event.dateOfEvent || event.date || "");
    setUpdatedTime(event.time || "");
    setUpdatedPlace(event.location || "");
    setModalVisible(true);
  };

  const handleEventUpdateSubmit = (e) => {
    e.preventDefault();
    if (selectedEvent) {
      const updatedEventData = {
        date: updatedDate,
        time: updatedTime,
        place: updatedPlace,
      };
      dispatch(updateEvent(selectedEvent._id, updatedEventData));
      message.success("Event updated successfully!");
      setModalVisible(false);
    }
  };

  const handleModalClose = () => {
    setModalVisible(false);
    setSelectedEvent(null);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatarPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteMember=(memberId)=>{
    if(societies){
      const societyId = societies[0]?.societyId?._id;
     dispatch(DeleteMemberFromSociety(societyId,memberId))
     dispatch(getSocietyMembers(societyId))
    }
  }

  useEffect(() => {
    if (user && !name && !email) {
      // Set user data only if it hasn't been set yet
      setName(user.name);
      setEmail(user.email);
      setAvatarPreview(user.avatar?.url || "");
    }
    if(societies){
      setSocietyName(societies[0]?.societyId?.name)
      setSocietydescription(societies[0]?.societyId?.description)
      setSocietyAvatar(societies[0]?.societyId?.picture)
    }
   
  
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  
    if (isUpdated) {
      message.success("Profile Updated Successfully");
      dispatch(LoadUser()); // Load user only once after an update
      setPassword("");
      setConfirmPassword(""); // Clear confirm password field
      navigate("/user/Profile")
      dispatch({ type: UPDATE_PASSWORD_RESET });
    }
  }, [dispatch, error, user, isUpdated, name, email]);



  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg ml-10 mt-5">
        {/* Header */}
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-bold text-gray-700">Admin Settings</h2>
          <p className="text-sm text-gray-500">
            Manage societies, events, and admin preferences
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex border-b text-gray-600">
          {[
            { id: "profile", name: "Profile Management" },
            { id: "society", name: "Manage Society" },
            { id: "events", name: "Manage Events" },
            { id: "users", name: "Manage Users" },
            { id: "notifications", name: "Notification Preferences" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`flex-1 text-sm py-3 border-b-2 ${
                selectedTab === tab.id
                  ? "border-blue-600 text-blue-600 font-medium"
                  : "border-transparent hover:text-blue-600"
              } transition-all duration-300`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">

        {selectedTab === "profile" && (
            <form className="space-y-4" onSubmit={updateProfileSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                />
              </div>
             {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-600 text-sm mb-2">New Password</label>
            <input
              type="password"
              placeholder="********"
              value={password}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-600 text-sm mb-2">Confirm New Password</label>
            <input
              type="password"
              placeholder="********"
              value={confirmPassword}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              onChange={(e)=>setConfirmPassword(e.target.value)}
            />
          </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Profile Picture
                </label>
                <input
                  type="file"
                  onChange={handleAvatarChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                />
                {avatarPreview && (
                  <img
                    src={avatarPreview}
                    alt="Avatar Preview"
                    className="w-16 h-16 mt-2 rounded-full"
                  />
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-all"
              >
                {loading ? "Updating..." : "Save Changes"}
              </button>
            </form>
          )}
          
          {/* Manage Societies Tab */}
          {selectedTab === "society" && (
            <form className="space-y-4" onSubmit={handleSocietyUpdate}>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Society Name
                </label>
                <input
                  type="text"
                  placeholder="Enter society name"
                  value={SocietyName}
                  onChange={(e) => setSocietyName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Description
                </label>
                <input
                  type="description"
                  value={Societydescription}
                  onChange={(e) => setSocietydescription(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Society Picture
                </label>
                <input
                  type="file"
                  onChange={handleAvatarChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                />
                {setSocietyAvatar && (
                  <img
                    src={SocietyAvatar}
                    alt="Avatar Preview"
                    className="w-16 h-16 mt-2 rounded-full"
                  />
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-all"
              >
                {loading ? "Updating..." : "Update Society"}
              </button>
            </form>
          )}

          {/* Manage Events Tab */}
          {selectedTab === "events" && (
            <div className="w-full bg-gray-100 rounded-lg p-4 mb-6">
              <h4 className="text-lg font-medium mb-1 ml-4 text-gray-400">
                Upcoming Events
              </h4>
              {upcomingEvents && upcomingEvents.length > 0 ? (
                <EventList
                  events={upcomingEvents}
                  societies={societies}
                  onEventClick={handleEventClick} // Pass the click handler
                />
              ) : (
                <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
                  <span className="material-icons text-gray-400">event_busy</span>
                  <span>No upcoming events available.</span>
                </p>
              )}
            </div>
          )}

{selectedTab === "users" && (
  // Members Section
  <div className="bg-white shadow-lg rounded-lg p-6">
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
              <td className="py-3 px-4">{member.userId.name}</td>
              <td className="py-3 px-4">{member.userId.email}</td>
              <td className="py-3 px-4">
                {member.teamId ? member.teamId.name : "No team assigned"}
              </td>
              <td className="py-3 px-4">
                {member.role}
              </td>
              <td className="py-3 px-4 text-center">
                <button
                  onClick={() => handleDeleteMember(member.userId._id)}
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
)}

        {/* Admin Preferences Tab */}
        {selectedTab === "notifications" && (
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Admin Preferences
              </h3>
              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg border border-gray-300 hover:bg-gray-200">
                Enable Maintenance Mode
              </button>
              <button className="w-full bg-red-100 text-red-600 py-2 rounded-lg border border-red-300 hover:bg-red-200 mt-4">
                Reset All Data
              </button>
            </div>
          )}

      </div>


      {/* Modal */}
      {modalVisible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-bold text-gray-700 mb-4">
              Update Event Details
            </h3>
            <form onSubmit={handleEventUpdateSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-600">
                  Date
                </label>
                <input
                  type="date"
                  value={updatedDate}
                  onChange={(e) => setUpdatedDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-600">
                  Time
                </label>
                <input
                  type="time"
                  value={updatedTime}
                  onChange={(e) => setUpdatedTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-600">
                  Place
                </label>
                <input
                  type="text"
                  value={updatedPlace}
                  onChange={(e) => setUpdatedPlace(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                />
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={handleModalClose}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default AdminSettings;
