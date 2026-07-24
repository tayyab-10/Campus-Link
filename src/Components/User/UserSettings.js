import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { message, Modal } from "antd";
import {
  clearError,
  getNotificationPreference,
  LoadUser,
  updateNotificationPreference,
  UpdateProfile,
} from "../../Actions/userActions";
import { UPDATE_PASSWORD_RESET, UserSidebarItems, LeadSidebarItems, leadSidebarItems } from "../../Constants/UserConstants";
import { useNavigate } from "react-router-dom";
import { getUserSocieties } from "../../Actions/societyactions";
import { getuserRegisteredEvent } from "../../Actions/ChannelActions";
import { EventFeedback } from "../../Actions/EventAction";
import axios from 'axios'; // Add axios for API calls
import ReusableSidebar from "../Reuseable Components/ReusableSidebar";
import { getSelectedSociety } from "../../Utils/societyStorage";

const UserSettings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isNotificationsEnabled, error: userError } = useSelector((state) => state.User);
  const { societies, error: societiesError } = useSelector((state) => state.GetSocieties);
  const { error, loading, isUpdated } = useSelector((state) => state.UpdateUserProfile);
  const { events: UserRegisteredEvents, error: userRegisteredEventsError } = useSelector((state) => state.GetuserREgisterEvents);

  const [selectedTab, setSelectedTab] = useState("profile");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submittedFeedback, setSubmittedFeedback] = useState({});
  const [avatar, setAvatar] = useState();
  const [avatarPreview, setAvatarPreview] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  // For mobile sidebar drawer
  const [mobileDrawerVisible, setMobileDrawerVisible] = useState(false);

  const SocietyId=getSelectedSociety()

  useEffect(() => {
    dispatch(getNotificationPreference());
  }, [dispatch]);

  useEffect(() => {
    if (userError) {
      message.error(userError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (societiesError) {
      message.error(societiesError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (userRegisteredEventsError) {
      message.error(userRegisteredEventsError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [userError, societiesError, userRegisteredEventsError, dispatch]);

  const userSocietyRole =
  societies?.find(
    (soc) => soc.societyId?._id === SocietyId
  )?.role || user?.role;

  const updateProfileSubmit = (e) => {
    e.preventDefault();

    // Only check password match if password fields are filled
    if (password || confirmPassword) {
      if (password !== confirmPassword) {
        message.error("Passwords do not match!");
        return;
      }
    }

    const myForm = new FormData();
    // Only append fields that have changed or are filled
    if (name && name !== user.name) myForm.append("name", name);
    if (email && email !== user.email) myForm.append("email", email);
    if (password) myForm.append("password", password);
    if (avatar) myForm.append("avatar", avatar);

    // Only dispatch update if at least one field is provided
    if ([...myForm.entries()].length > 0) {
      dispatch(UpdateProfile(myForm));
    } else {
      message.info("No changes to update.");
    }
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

  const handleTwoFactorToggle = async () => {
    const newTwoFactorState = !twoFactorEnabled;
    try {
      // Send API request to update isMFAEnabled (using correct field name)
      const response = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}/api/auth/updateUser`, 
        { isMFAEnabled: newTwoFactorState }, // Changed field name
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          withCredentials: true,
        }
      );
      
      // Verify the update was successful
      if (response.data.success) {
        setTwoFactorEnabled(newTwoFactorState);
        message.success(`Two-Factor Authentication ${newTwoFactorState ? 'enabled' : 'disabled'}`);
        dispatch(LoadUser()); // Refresh user data
      } else {
        throw new Error(response.data.message || "Update failed");
      }
    } catch (error) {
      console.error("2FA Update Error:", error);
      setTwoFactorEnabled(twoFactorEnabled); // Revert UI state on error
      message.error(error.response?.data?.message || "Failed to update Two-Factor Authentication");
    }
  };
  
  const handleAccountDeletion = () => {
    Modal.confirm({
      title: 'Are you sure you want to delete your account?',
      content: 'This action cannot be undone. All your data will be permanently removed.',
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk() {
        // Add your account deletion logic here
      },
      onCancel() {
    
      },
    });
  };

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setAvatarPreview(user.avatar?.url || "");
      setName(user.name || "");
      setEmail(user.email || "");
      setAvatarPreview(user.avatar?.url || "");
      setTwoFactorEnabled(user.isMFAEnabled || false); 
    }
    

    dispatch(getUserSocieties(user._id));
    dispatch(getuserRegisteredEvent(user._id));

    if (error) {
      message.error(error);
      dispatch(clearError());
    }

    if (isUpdated) {
      message.success("Profile Updated Successfully");
      dispatch(LoadUser());
      setPassword("");
      setConfirmPassword("");
      navigate(`/Profile`);
      dispatch({ type: UPDATE_PASSWORD_RESET });
    }
  }, [dispatch, error, user, isUpdated, navigate]);

  const eventsWithoutFeedback = UserRegisteredEvents.filter((event) => {
    const userFeedback = event.feedback.find(
      (fb) => fb.userId === user._id
    );
    return !userFeedback;
  });

  const handleEventFeedback = async (event) => {
    try {
      const result = await dispatch(EventFeedback(event._id, user._id));
      message.success("Your Feedback is recorded successfully");
      setSubmittedFeedback((prev) => ({
        ...prev,
        [event._id]: true,
      }));
    } catch (err) {
      message.error("An error occurred while giving feedback for the event.");
    }
  };

const handleNotificationToggle = (e) => {
  const isChecked = e.target.checked;
  dispatch(updateNotificationPreference(isChecked));
  message.success(
    isChecked
      ? "You will receive event notifications."
      : "You have opted out of event notifications."
  );
};
  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
      {/* Sidebar: hidden on mobile, visible on md+ */}

      <div className="lg:w-1/4">
  <ReusableSidebar
    items={userSocietyRole === 'lead' ? leadSidebarItems : UserSidebarItems}
    profilePath={userSocietyRole === "lead" ? "/lead/profile" : "/Profile"}
    settingsPath={userSocietyRole === "lead" ? "/lead/settings" : "/settings"}
  />
</div>

      {/* Main content */}
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg mx-auto mt-5 px-2 mr-12 sm:px-4 md:ml-10 md:mt-5">
        {/* Header */}
        <div className="border-b px-2 sm:px-6 py-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-700">Settings</h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Manage your account and preferences
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex flex-wrap w-full border-b text-gray-600 text-xs sm:text-sm">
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
              className={`flex-1 text-center py-2 px-1 sm:py-3 sm:px-2 border-b-2 ${
                selectedTab === tab.id
                  ? "border-blue-600 text-blue-600 font-medium"
                  : "border-transparent hover:text-blue-600 hover:border-gray-300"
              } transition-all duration-300 whitespace-nowrap`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-2 sm:p-6">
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
                  placeholder="Leave blank to keep unchanged"
                  value={password}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-600 text-sm mb-2">Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Leave blank to keep unchanged"
                  value={confirmPassword}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                  onChange={(e) => setConfirmPassword(e.target.value)}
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
   {typeof isNotificationsEnabled === 'boolean' && (
  <input
    type="checkbox"
    id="event-notifications"
    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
    checked={isNotificationsEnabled}
    onChange={handleNotificationToggle}
  />
)}
      <label htmlFor="event-notifications" className="ml-2 text-gray-600">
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
    
    {/* Two-Factor Authentication Section */}
    <div className="space-y-4 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-700">Two-Factor Authentication (2FA)</h4>
          <p className="text-sm text-gray-500 mt-1">
            {twoFactorEnabled 
              ? "Currently protecting your account"
              : "Add an extra layer of security"}
          </p>
        </div>
        <button
          type="button"
          onClick={handleTwoFactorToggle}
          className={`px-4 py-2 rounded-lg border ${
            twoFactorEnabled
              ? "bg-green-100 text-green-700 border-green-300"
              : "bg-gray-100 text-gray-700 border-gray-300"
          } hover:opacity-80 transition-all`}
        >
          {twoFactorEnabled ? "Enabled" : "Enable"}
        </button>
      </div>

      {twoFactorEnabled && (
        <button
        onClick={handleTwoFactorToggle}
          className="w-full bg-red-100 text-red-600 py-2 rounded-lg border border-red-300 hover:bg-red-200 mt-4"
        >
          Disable 2FA
        </button>
      )}
    </div>

    {/* Account Deletion Section */}
    <div className="border-t border-gray-200 pt-4">
      <h4 className="font-medium text-gray-700 mb-2">Danger Zone</h4>
      <button 
        className="w-full bg-red-100 text-red-600 py-2 rounded-lg border border-red-300 hover:bg-red-200 mt-4"
        onClick={handleAccountDeletion}
      >
        Delete Account
      </button>
    </div>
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
                    className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white rounded-lg p-4 shadow-md"
                  >
                    {society.societyId ? (
                      <>
                        <div className="flex flex-col mb-2 sm:mb-0">
                          <span className="text-gray-700 font-medium text-base sm:text-lg">
                            {society.societyId.Societyname}
                          </span>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {society.societyId.description}
                          </p>
                        </div>
                        <button className="text-red-600 hover:underline text-sm sm:text-base mt-2 sm:mt-0">
                          Leave
                        </button>
                      </>
                    ) : (
                      <p className="text-xs sm:text-sm text-gray-600">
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
                        className="flex flex-col bg-white rounded-lg p-3 sm:p-4 shadow-md"
                      >
                        <span className="text-gray-700 font-medium mb-2 text-base sm:text-lg">{event.name}</span>
                        <textarea
                          placeholder="Write your feedback..."
                          className="w-full border border-gray-300 rounded-lg p-2 text-xs sm:text-sm text-gray-600"
                          disabled={submittedFeedback[event._id]}
                        />
                        <button
                          className={`self-end px-3 sm:px-4 py-2 rounded-lg mt-2 text-xs sm:text-base ${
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
                  <div className="text-gray-500 text-center text-xs sm:text-base">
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