import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { LoadUser, updateNotificationPreference, UpdateProfile } from "../../../Actions/userActions";
import { clearError, DeleteMemberFromSociety, getsocietyBySocietyId, getSocietyMembers, updateSociety } from "../../../Actions/societyactions";
import { updateEvent } from "../../../Actions/EventAction";
import { AdminSidebarItems, UPDATE_PASSWORD_RESET } from "../../../Constants/UserConstants";
import { useNavigate } from "react-router-dom";
import EventList from "../../Reuseable Components/EventsList";
import { AiOutlineDelete } from "react-icons/ai";
import ReusableSidebar from "../../Reuseable Components/ReusableSidebar";
import { getSelectedSociety } from "../../../Utils/societyStorage";
import { updateMemberRole } from "../../../Actions/MemberAction";
import { HomeRounded, Dashboard, Groups, MessageOutlined, Settings } from "@mui/icons-material";

const AdminSettings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { societies, error: societiesError } = useSelector((state) => state.GetSocieties);
  const { events, error: userEventsError } = useSelector((state) => state.getuserEvents);
  const { user, isNotificationsEnabled, error: userError } = useSelector((state) => state.User);
  const { error, loading, isUpdated } = useSelector((state) => state.UpdateUserProfile);
  const { members, filteredMembers, error: societyMembersError } = useSelector(
    (state) => state.GetSocietyMembers
  );
  const { society, error: singleSocietyError } = useSelector((state) => state.SingleSocietyReducer);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [updatedDate, setUpdatedDate] = useState("");
  const [updatedTime, setUpdatedTime] = useState("");
  const [updatedPlace, setUpdatedPlace] = useState("");
  const [selectedTab, setSelectedTab] = useState("profile");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState();
  const [avatarPreview, setAvatarPreview] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [SocietyName, setSocietyName] = useState("");
  const [Societydescription, setSocietydescription] = useState("");
  const [SocietyAvatar, setSocietyAvatar] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Social links state
  const [socialLinks, setSocialLinks] = useState([{ name: '', url: '' }]);

  const societyId = getSelectedSociety();

  // Fetch society and members only when societyId changes
  useEffect(() => {
    if (societyId) {
      dispatch(getsocietyBySocietyId(societyId));
      dispatch(getSocietyMembers(societyId, "lead"));
    }
    // eslint-disable-next-line
  }, [dispatch, societyId]);

  // Set user data when user changes
  useEffect(() => {
    if (user && !name && !email) {
      setName(user.name);
      setEmail(user.email);
      setAvatarPreview(user.avatar?.url || "");
    }
    // eslint-disable-next-line
  }, [user]);

  // Set society data when society changes
  useEffect(() => {
    if (society) {
      setSocietyName(society.Societyname);
      setSocietydescription(society.description);
      setSocietyAvatar(society.picture?.url);
      setSocialLinks(
        Array.isArray(society.social_links) && society.social_links.length > 0
          ? society.social_links.map(link => ({ name: link.name || '', url: link.url || '' }))
          : [{ name: '', url: '' }]
      );
    }
  }, [society]);

  // Handle errors
  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (societiesError) {
      message.error(societiesError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (userEventsError) {
      message.error(userEventsError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (userError) {
      message.error(userError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (societyMembersError) {
      message.error(societyMembersError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (singleSocietyError) {
      message.error(singleSocietyError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [error, societiesError, userEventsError, userError, societyMembersError, singleSocietyError, dispatch]);

  // Handle profile update
  useEffect(() => {
    if (isUpdated) {
      message.success("Profile Updated Successfully");
      dispatch(LoadUser());
      setPassword("");
      setConfirmPassword("");
      navigate("/user/Profile");
      dispatch({ type: UPDATE_PASSWORD_RESET });
    }
  }, [isUpdated, dispatch, navigate]);

  const handleSocietyUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData();
    if (SocietyName) formData.append("name", SocietyName);
    if (Societydescription) formData.append("description", Societydescription);
    // Always send picture, whether string (old URL) or File
    if (SocietyAvatar) {
      if (typeof SocietyAvatar === "string") {
        // Send as picture[url] for backend compatibility
        formData.append("picture[url]", SocietyAvatar);
      } else {
        formData.append("picture", SocietyAvatar); // send File
      }
    }
    // Add social_links as JSON string
    socialLinks.filter(link => link.name && link.url).forEach((link, idx) => {
      formData.append(`social_links[${idx}][name]`, link.name);
      formData.append(`social_links[${idx}][url]`, link.url);
    });
    if (societyId) {
      dispatch(updateSociety(societyId, formData));
      message.success("Society updated successfully");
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
    if (file && file.size <= 5 * 1024 * 1024) {
      setAvatar(file);
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatarPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else if (file) {
      message.error("File size must be less than 5MB");
      setAvatar(null);
      setAvatarPreview(null);
    }
  };

  const handleDeleteMember = async (memberId) => {
    try {
      const result = await dispatch(DeleteMemberFromSociety(societyId, memberId));
      // If using redux-thunk, result may be in result?.payload
      const res = result?.payload || result;
      if (res && res.success) {
        message.success("Member removed successfully");
        dispatch(getSocietyMembers(societyId));
      } else {
        message.error(res?.message || "Failed to remove member");
      }
    } catch (error) {
      message.error(error?.message || "Failed to remove member");
    }
  };

  const handlePromoteToPresident = (leadUserId) => {
    if (!user || !user._id) return;
    // Demote current admin (logged-in user) to member
    dispatch(updateMemberRole(user._id, "member"));
    // Promote selected lead to admin
    dispatch(updateMemberRole(leadUserId, "admin"));
    dispatch(getSocietyMembers(societyId));
    message.success("Lead promoted to President. You are now a member.");
  };

    const mySocietyMember = members?.find(soc => soc.userId?._id === user?._id);
    const myRole = mySocietyMember?.role?.toLowerCase() || user?.role?.toLowerCase();
    const rolePrefix = myRole === "vice-president" ? "/vice-president" : "/president";
  
    const sidebarItems = [
      { label: "My Profile", icon: <HomeRounded className="text-blue-500 mb-2" />, to: `${rolePrefix}/profile` },
      { label: "Dashboard", icon: <Dashboard className="mb-2" />, to: `${rolePrefix}/dashboard` },
      { label: "Societies", icon: <Groups className="mb-2" />, to: "/societies" },
      { label: "Chats", icon: <MessageOutlined className="mb-2" />, to: "/chat" },
      { label: "Settings", icon: <Settings className="mb-2" />, to: `${rolePrefix}/settings` }
    ];

  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
      {/* Mobile Sidebar Toggle */}
      
      <ReusableSidebar
                    items={sidebarItems}
                    profilePath={`${rolePrefix}/profile`}
                    settingsPath={`${rolePrefix}/settings`}
                  />

      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg md:ml-10 mt-5 mx-4 md:mx-0 mb-6 md:mb-0">
        {/* Header */}
        <div className="border-b px-4 md:px-6 py-8">
          <h2 className="text-xl font-bold text-gray-700">Admin Settings</h2>
          <p className="text-sm text-gray-500">
            Manage societies, events, and admin preferences
          </p>
        </div>

        {/* Tabs Navigation - Scrollable on mobile */}
         <div className="flex flex-wrap w-full border-b text-gray-600 text-xs sm:text-sm">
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
        <div className="p-4 md:p-6">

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
            <>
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
                  <textarea
                    value={Societydescription}
                    onChange={(e) => setSocietydescription(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                    rows="3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Society Picture
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    value={SocietyAvatar instanceof File ? SocietyAvatar.name : ''}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        if (file.size > 5 * 1024 * 1024) {
                          message.error('Society picture must be less than 5MB');
                          return;
                        }
                        setSocietyAvatar(file);
                      }
                    }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500"
                  />
                  {/* Show preview for both file and string */}
                  {SocietyAvatar && (
                    <img
                      src={
                        typeof SocietyAvatar === 'string'
                          ? SocietyAvatar
                          : SocietyAvatar instanceof File || SocietyAvatar instanceof Blob
                            ? URL.createObjectURL(SocietyAvatar)
                            : ''
                      }
                      alt="Society Preview"
                      className="w-16 h-16 mt-2 rounded-full"
                    />
                  )}
                </div>
                {/* Social Links Section */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Social Links</label>
                  <div className="space-y-2">
                    {socialLinks.map((link, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Platform (e.g. Facebook)"
                          value={link.name}
                          onChange={e => {
                            const updated = [...socialLinks];
                            updated[idx].name = e.target.value;
                            setSocialLinks(updated);
                          }}
                          className="w-1/3 border border-gray-300 rounded-lg px-2 py-1 text-gray-700 focus:outline-none focus:border-blue-500"
                        />
                        <input
                          type="url"
                          placeholder="https://..."
                          value={link.url}
                          onChange={e => {
                            const updated = [...socialLinks];
                            updated[idx].url = e.target.value;
                            setSocialLinks(updated);
                          }}
                          className="w-2/3 border border-gray-300 rounded-lg px-2 py-1 text-gray-700 focus:outline-none focus:border-blue-500"
                        />
                        <button
                          type="button"
                          onClick={() => setSocialLinks(socialLinks.filter((_, i) => i !== idx))}
                          className="text-red-500 hover:text-red-700 text-lg px-2"
                          title="Remove"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => setSocialLinks([...socialLinks, { name: '', url: '' }])}
                      className="mt-2 bg-green-100 text-green-700 px-3 py-1 rounded hover:bg-green-200 text-sm"
                    >
                      + Add Social Link
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-all mt-4"
                >
                  {loading ? "Updating..." : "Update Society"}
                </button>
              </form>

              {/* Leads Section - Improved for mobile */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Team Leads</h3>
                {filteredMembers && filteredMembers.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-1">
                    {filteredMembers.map((lead) => (
                      <div key={lead._id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-800">{lead.userId?.name}</h4>
                            <p className="text-sm text-gray-600">{lead.userId?.email}</p>
                            <p className="text-sm text-gray-500 mt-1">
                              Team: {lead.teamId?.name || 'No team assigned'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handlePromoteToPresident(lead.userId?._id)}
                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                          >
                            Promote
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 bg-gray-100 border border-gray-200 rounded-lg p-4 text-center mt-2">No leads found for this society.</p>
                )}
              </div>
            </>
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
                  onEventClick={handleEventClick}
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
            // Members Section - Improved for mobile
            <div className="bg-white rounded-lg">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Society Members</h3>
              {members.length > 0 ? (
                <div className="grid gap-3">
                  {members.map((member) => (
                    <div key={member._id} className="border rounded-lg p-4 bg-white shadow-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-800">{member.userId?.name}</h4>
                          <p className="text-sm text-gray-600">{member.userId?.email}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                              {member.teamId ? member.teamId.name : "No team"}
                            </span>
                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                              {member.role}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteMember(member.userId._id)}
                          className="text-red-600 hover:text-red-800 p-1"
                          aria-label="Delete member"
                        >
                          <AiOutlineDelete size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 bg-gray-100 border border-gray-200 rounded-lg p-4 text-center">
                  No members found in this society.
                </p>
              )}
            </div>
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
        </div>
      </div>

      {/* Modal */}
      {modalVisible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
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
  );
};

export default AdminSettings;