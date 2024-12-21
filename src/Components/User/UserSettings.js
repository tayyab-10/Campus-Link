import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import {
  clearError,
  LoadUser,
  UpdateProfile,
} from "../../Actions/userActions";
import { UPDATE_PASSWORD_RESET } from "../../Constants/UserConstants";
import { useNavigate } from "react-router-dom";
import { getUserSocieties } from "../../Actions/societyactions";
import { getuserRegisteredEvent } from "../../Actions/ChannelActions";
import { EventFeedback } from "../../Actions/EventAction";


const UserSettings = () => {
  const dispatch = useDispatch();
  const navigate=useNavigate()
  const { user } = useSelector((state) => state.User);
  const { societies } = useSelector((state) => state.GetSocieties);
  const { error, loading, isUpdated } = useSelector(
    (state) => state.UpdateUserProfile
  );
  const { events: UserRegisteredEvents } = useSelector(
      (state) => state.GetuserREgisterEvents
    );
  

  const [selectedTab, setSelectedTab] = useState("profile");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [submittedFeedback, setSubmittedFeedback] = useState({});
 
  const [avatar, setAvatar] = useState();
  const [avatarPreview, setAvatarPreview] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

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

  useEffect(() => {
    if (user && !name && !email) {
      // Set user data only if it hasn't been set yet
      setName(user.name);
      setEmail(user.email);
      setAvatarPreview(user.avatar?.url || "");
      
    }
    dispatch(getUserSocieties(user._id))
    dispatch(getuserRegisteredEvent(user._id));  
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  
    if (isUpdated) {
      message.success("Profile Updated Successfully");
      dispatch(LoadUser()); 
      setPassword("");
      setConfirmPassword(""); // Clear confirm password field
      navigate("/:name/:role/Profile")
      dispatch({ type: UPDATE_PASSWORD_RESET });
    }
  }, [dispatch, error, user, isUpdated, name, email]);


  const eventsWithoutFeedback = UserRegisteredEvents.filter((event) => {
    const userFeedback = event.feedback.find(
      (fb) => fb.userId === user._id
    );
    return !userFeedback; 
  });

  const handleEventFeedback=async(event)=>{
    try {
            const result = await dispatch(EventFeedback(event._id,user._id));
           message.success("Your Feedback is recorded successfully");
           setSubmittedFeedback((prev) => ({
            ...prev,
            [event._id]: true,
          }));
       } catch (err) {
         message.error("An error occurred while giving feedback for the event.");
       }
     };
  


 
  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg ml-10 mt-5">
        {/* Header */}
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-bold text-gray-700">Settings</h2>
          <p className="text-sm text-gray-500">
            Manage your account and preferences
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex w-full border-b text-gray-600 text-sm sm:text-sm">
  {[
    { id: "profile", name: "Profile Management" },
    { id: "notifications", name: "Notification Preferences" },
    { id: "privacy", name: "Privacy & Security" },
    { id: "societies", name: "Connected Societies" },
    { id: "events", name: "Event Feedback" },
  ].map((tab) => (
    <button
      key={tab.id}
      onClick={() => setSelectedTab(tab.id)}
      className={`flex-1 text-center py-3 px-2 border-b-2 ${
        selectedTab === tab.id
          ? "border-blue-600 text-blue-600 font-medium"
          : "border-transparent hover:text-blue-600 hover:border-gray-300"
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

          {selectedTab === "notifications" && (
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Notification Preferences
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="event-notifications"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="event-notifications"
                    className="ml-2 text-gray-600"
                  >
                    Receive event notifications
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="email-alerts"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="email-alerts" className="ml-2 text-gray-600">
                    Receive email alerts
                  </label>
                </div>
              </div>
            </div>
          )}

          {selectedTab === "privacy" && (
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Privacy & Security
              </h3>
              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg border border-gray-300 hover:bg-gray-200">
                Enable Two-Factor Authentication (2FA)
              </button>
              <button className="w-full bg-red-100 text-red-600 py-2 rounded-lg border border-red-300 hover:bg-red-200 mt-4">
                Delete Account
              </button>
            </div>
          )}

          {selectedTab === "societies" && (
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Connected Societies
              </h3>
              <ul className="space-y-4">
                {societies?.map((society, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-white rounded-lg p-4 shadow-md"
                  >
                    {society.societyId ? (
                      <>
                        <div className="flex flex-col">
                          <span className="text-gray-700 font-medium">
                            {society.societyId.name}
                          </span>
                          <p className="text-sm text-gray-600">
                            {society.societyId.description}
                          </p>
                        </div>
                        <button className="text-red-600 hover:underline">
                          Leave
                        </button>
                      </>
                    ) : (
                      <p className="text-sm text-gray-600">
                        Society information is unavailable
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

{selectedTab === "events" && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Event Feedback
          </h3>
          <ul className="space-y-4">
          {eventsWithoutFeedback && eventsWithoutFeedback.length > 0 ? (
  <>
    {eventsWithoutFeedback.map((event, index) => (
      <li
        key={index}
        className="flex flex-col bg-white rounded-lg p-4 shadow-md"
      >
        <span className="text-gray-700 font-medium mb-2">{event.name}</span>
        <textarea
          placeholder="Write your feedback..."
          className="w-full border border-gray-300 rounded-lg p-2 text-gray-600"
          disabled={submittedFeedback[event._id]} 
        />
        <button
          className={`self-end px-4 py-2 rounded-lg mt-2 ${
            submittedFeedback[event._id]
              ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
          onClick={() => handleEventFeedback(event)}
          disabled={submittedFeedback[event._id]} 
        >
          {submittedFeedback[event._id]
            ? "Feedback Submitted"
            : "Submit Feedback"}
        </button>
      </li>
    ))}
  </>
) : (
  <div className="text-gray-500 text-center">
    No events available for feedback.
  </div>
)}
          </ul>
        </div>
      )}
        </div>
      </div>
    </div>
  );
};

export default UserSettings;
