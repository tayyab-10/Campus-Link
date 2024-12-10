import React, { useEffect } from "react";
import Sidebar from "./Sidebar";
import ProfileHeader from "../Reuseable Components/UserProfileHeader";
import TaskList from "../Reuseable Components/TaskList";
import SocietiesList from "../Reuseable Components/SocietyList";
import EventList from "../Reuseable Components/EventsList";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import { message } from "antd";
import {
  getAllSocietyEvents,
  getuserRegisteredEvent,
  RegisterEvent,
} from "../../Actions/EventAction";
import ReusableProfile from "../ReusableProfile/ReusableProfile";
import { GetUserTasks } from "../../Actions/TaskActions";

const UserProfile = () => {
  const dispatch = useDispatch();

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
        dispatch(getuserRegisteredEvent(user._id)); // Refresh the registered events list
      } else {
        message.error(result?.message || "Failed to register for the event.");
      }
    } catch (err) {
      message.error("An error occurred while registering for the event.");
    }
  };

  const TopBar = () => (
    <ProfileHeader
      name={user?.name }
      department={`Department of ${user?.department}`}
      imageSrc={user?.avatar?.url}
    />
  );

  const MiddleComp = () => (
    <div>
      <div className="w-full mb-6">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <TaskList title="TO DO" tasks={userTasks} />
        </div>
      </div>
      <div className="w-full mb-6">
        {loading ? (
          <p>Loading societies...</p>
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
    <div className="w-full bg-gray-100 rounded-lg p-4 mb-6">
      <h4 className="text-lg font-medium mb-1 ml-4 text-gray-400">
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
                  events={[event]} // Pass each event as a single-item array
                  societies={societies}
                  onEventClick={(e) => console.log("Event clicked:", e)}
                />
              </div>

              {/* Register Button or Registered Text */}
              {UserRegisteredEvents?.some((e) => e._id === event._id) ? (
                  <span className="px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full border border-green-500 shadow-md">
                    ✔ Registered
                  </span>
                ) : (
                  <button
                    onClick={() => handleRegisterEvent(event)}
                    className="px-4 py-2 ml-1 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition duration-200 ease-in-out"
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

  return (
    <div className="flex flex-row bg-gray-100 min-h-screen">
      <div className="h-96">
        <Sidebar />
      </div>
      <ReusableProfile
        TopBar={TopBar}
        MiddleComp={MiddleComp}
        BottomComp={BottomComp}
      />
    </div>
  );
};

export default UserProfile;
