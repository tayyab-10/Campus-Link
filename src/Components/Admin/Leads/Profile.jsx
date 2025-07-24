import React, { useEffect } from "react";
import Sidebar from "./Sidebar";
import { useDispatch, useSelector } from "react-redux";
import ProfileHeader from "../../Reuseable Components/UserProfileHeader";
import { message } from "antd";
import EventList from "../../Reuseable Components/EventsList";
import { clearError } from "../../../Actions/userActions";
import { getAllSocietyEvents, getuserRegisteredEvent, RegisterEvent } from "../../../Actions/EventAction";
import ReusableProfile from "../../ReusableProfile/ReusableProfile";
import UserOptions from "./SpeedDial";
import { GetMembersOfTeam } from "../../../Actions/TeamActions";
import { getUserSocieties } from "../../../Actions/societyactions";
import { getSelectedSociety } from "../../../Utils/societyStorage";

const AdminProfile = () => {
  const dispatch = useDispatch();
  const { error, loading, societies } = useSelector((state) => state.GetSocieties);
  const { user } = useSelector((state) => state.User);
  const { events } = useSelector((state) => state.getuserEvents);
  const { members } = useSelector((state) => state.getTeamMembers);
  const { events: UserRegisteredEvents } = useSelector(
    (state) => state.GetuserREgisterEvents
  );

  const SocietyId=getSelectedSociety()

  useEffect(() => {
  dispatch(getUserSocieties(user?._id)); 
}, [dispatch]);


  useEffect(() => {
  if (error) {
    message["error"](error);
    dispatch(clearError());
  }

  if (user?._id) {
    dispatch(GetMembersOfTeam(SocietyId));
    dispatch(getuserRegisteredEvent(user._id));
    dispatch(getAllSocietyEvents(SocietyId));
  }
}, [dispatch,user, error]);


  const handleRegisterEvent = async (event) => {
    try {
      const result = await dispatch(RegisterEvent(event._id));
      if (result) {
        message.success("Successfully registered for the event!");
        dispatch(getuserRegisteredEvent(user._id));
      } else {
        message.error(result?.message || "Failed to register for the event.");
      }
    } catch (err) {
      message.error("An error occurred while registering for the event.");
    }
  };

  const TopBar = () => (
    <ProfileHeader
      name={user?.name}
      department="Department of Computer Science"
      imageSrc={user?.avatar.url}
    />
  );

  const MiddleComp = () => (
    <div>
      {/* Top Members Section */}
      <div className="w-full lg:ml-0 lg:w-full sm:w-3/4 md:w-2/3 mx-auto bg-gray-100 rounded-lg p-4 mb-6">
        <h2 className="text-lg font-medium mb-4 text-gray-400">Top Members</h2>
        <ul className="space-y-3 list-none">
          {members && members.map((member, index) => (
            <li
              key={index}
              className="border bg-white rounded-lg pl-4 py-2 hover:translate-x-1 transition-transform duration-200 hover:bg-gray-300 hover:shadow-lg"
            >
              {member.user.name} - {member.role}
            </li>
          ))}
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
  });

  const BottomComp = () => (
    <div>
      {/* Upcoming Events Section */}
      <div className="w-full bg-gray-100 rounded-lg p-4 mb-6">
        <h4 className="text-lg font-medium mb-4 text-gray-400">Upcoming Events</h4>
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

      {/* Past Events Section */}
      <div className="w-full bg-gray-100 rounded-lg p-4 mb-8">
        <h4 className="text-lg font-medium mb-4 text-gray-400">Past Events</h4>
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
                    events={[event]}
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

  return (
    <div className="flex flex-col sm:flex-row bg-gray-100 min-h-screen">
      <UserOptions />
      <div className="w-full sm:w-64 sm:h-screen">
        <Sidebar />
      </div>
      <div className="flex-1 p-4 sm:p-6">
        <ReusableProfile
          TopBar={TopBar}
          MiddleComp={MiddleComp}
          BottomComp={BottomComp}
        />
      </div>
    </div>
  );
};

export default AdminProfile;