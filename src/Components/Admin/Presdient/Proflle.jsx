import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProfileHeader from "../../Reuseable Components/UserProfileHeader";
import { message } from "antd";
import EventList from "../../Reuseable Components/EventsList";
import { clearError } from "../../../Actions/userActions";
import { getAllSocietyEvents, getuserRegisteredEvent } from "../../../Actions/EventAction";
import ReusableProfile from "../../ReusableProfile/ReusableProfile";
import UserOptions from "./SpeedDial";
import { getSocietyMembers } from "../../../Actions/societyactions";
import Loader from "../../Loader/Loader";
import { getSelectedSociety } from "../../../Utils/societyStorage";
import ReusableSidebar from "../../Reuseable Components/ReusableSidebar";
import { AdminSidebarItems } from "../../../Constants/UserConstants";
import { HomeRounded, Dashboard, Groups, MessageOutlined, Settings } from "@mui/icons-material";

const AdminProfile = () => {
  const dispatch=useDispatch()
  const { error, loading, societies } = useSelector((state) => state.GetSocieties);
  const { user, error: userError } = useSelector((state) => state.User);
  const { events, error: userEventsError } = useSelector((state) => state.getuserEvents);
  const {members: societyMembers,filteredMembers: Leads, error: societyMembersError } = useSelector(
    (state) => state.GetSocietyMembers
  );
  const societyId=getSelectedSociety()
  
  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (userError) {
      message.error(userError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (userEventsError) {
      message.error(userEventsError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (societyMembersError) {
      message.error(societyMembersError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
    if (societyId) {
      dispatch(getSocietyMembers(societyId, "lead"));
      dispatch(getAllSocietyEvents(societyId));
    } else {
      message.warning("Society ID is not available.");
    }
  }, [dispatch, error, userError, userEventsError, societyMembersError, societyId]);
  

  const TopBar = () => (
    <ProfileHeader
      name={user.name}
      university={user?.university}
      imageSrc={user.avatar.url}
    />
  );

  const MiddleComp = () => (
  <div className="w-full mb-6 sm:bg-gray-100">
    <div className="w-full p-2 sm:p-4 bg-gray-00 rounded-lg shadow-md">
      <h3 className="text-lg sm:text-base font-medium mb-2 sm:mb-4 text-gray-400">Team Leads</h3>
      <ul className="grid grid-cols-1 gap-4">
        {Leads && Leads.length > 0 ? (
          Leads.map((member, idx) => (
            <li
              key={member._id || idx}
              className="border bg-white rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:scale-105 transition-transform duration-300 hover:bg-gray-300 hover:shadow-lg relative"
            >
              {/* Main content container */}
              <div className="flex-1 min-w-0 w-full">
                {/* Top row - name and status badges */}
                <div className="flex justify-between items-start w-full">
                  <div className="font-semibold text-gray-800 text-base truncate">
                    {typeof member.userId?.name === "string" ? member.userId.name : JSON.stringify(member.userId?.name)}
                  </div>
                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-1 sm:gap-2 ml-2">
                    <span className="text-xs text-blue-600 font-medium capitalize bg-blue-50 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full border border-blue-200">
                      {member.role || 'Member'}
                    </span>
                    {/* Team name badge on desktop only */}
                    {member.teamId?.name && (
                      <span className="hidden sm:inline text-xs text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded">
                        {member.teamId.name}
                      </span>
                    )}
                  </div>
                </div>
                {/* Email (below on both mobile and desktop) */}
                <div className="text-xs text-gray-500 truncate mt-1">
                  {member.userId?.email}
                </div>
                {/* Team name below email on mobile only */}
                {member.teamId?.name && (
                  <div className="sm:hidden text-xs text-gray-500 font-medium bg-gray-100 px-2 w-28 py-0.5 rounded mt-1">
                    {member.teamId.name}
                  </div>
                )}
              </div>
            </li>
          ))
        ) : (
          <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200 col-span-full">
            <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <span className="material-icons text-blue-500 text-2xl">group_work</span>
            </div>
            <h4 className="text-lg font-medium text-gray-800 mb-2">
              No Members Found
            </h4>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              No members found for your team. Invite others to join and collaborate!
            </p>
          </div>
        )}
      </ul>
    </div>
  </div>
);
  const now = new Date();

  const upcomingEvents = events?.filter(event => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate >= now; 
  });

  const pastEvents = events?.filter(event => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate < now;
  })
  // Sort by most recent first, then take only the last 10
  ?.sort((a, b) => new Date(b.dateOfEvent || b.date) - new Date(a.dateOfEvent || a.date))
  ?.slice(0, 5);

  
  const BottomComp = () => (

    
    <div>
    {/* Upcoming Events Section */}

    <div className="w-full bg-gray-100 rounded-lg p-4 mb-8">
  <h4 className="text-lg font-medium mb-4 ml-4 text-gray-400">Upcoming Events</h4>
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
              events={[event]} // Pass each event as a single-item array
              societies={societies}
            />
          </div>

          {/* Attendees Badge */}
          <div className="mt-4 sm:mt-0 sm:ml-auto flex justify-start sm:justify-center">
            <span className="text-green-700 px-3 py-1 text-sm font-semibold flex items-center space-x-2">
              <span className="material-icons text-green-500">people</span>
              <span>
                {event.attendees.length}{" "}
                {event.attendees.length === 1 ? "attendee" : "attendees"}
              </span>
            </span>
          </div>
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


    {/* Past Events Section */}
    <div className="w-full bg-gray-100 rounded-lg p-4 mb-8">
  <h4 className="text-lg font-medium mb-4 ml-4 text-gray-400">Past Events</h4>
  {pastEvents && pastEvents.length > 0 ? (
    <div>
      {pastEvents.map((event, index) => (
        <div
          key={index}
          className="mb-6 flex flex-col sm:flex-row sm:items-center sm:space-x-4"
        >
          {/* Event Card */}
          <div className="flex-grow">
            <EventList
              events={[event]} // Pass each event as a single-item array
              societies={societies}
            />
          </div>

          {/* Attendees Badge */}
          <div className="mt-4 sm:mt-0 sm:ml-auto flex justify-start sm:justify-center">
            <span className="text-green-700 px-3 py-1 text-sm font-semibold flex items-center space-x-2">
              <span className="material-icons text-green-500">people</span>
              <span>
                {event.attendees.length}{" "}
                {event.attendees.length === 1 ? "attendee" : "attendees"}
              </span>
            </span>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
      <span className="material-icons text-gray-400">event_busy</span>
      <span>No past events available.</span>
    </p>
  )}
</div>
  </div>
  );
  // Determine role from societies or user context
  const mySocietyMember = societyMembers?.find(soc => soc.userId?._id === user?._id);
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
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col sm:flex-row bg-white min-h-screen">
          <UserOptions />
           <div className="w-full sm:w-64 sm:h-max">
             <ReusableSidebar
               items={sidebarItems}
               profilePath={`${rolePrefix}/profile`}
               settingsPath={`${rolePrefix}/settings`}
             />
           </div>
          <div className="flex-1 p-4 sm:p-6">
            <div className="w-full bg-transparent sm:bg-white sm:rounded-2xl sm:shadow-lg sm:p-8 mb-6">
              <ReusableProfile
                TopBar={TopBar}
                MiddleComp={MiddleComp}
                BottomComp={BottomComp}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminProfile;
