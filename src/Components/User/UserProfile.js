import React, { useEffect } from "react";
import Sidebar from "./Sidebar";
import ProfileHeader from "../Reuseable Components/UserProfileHeader";
import TaskList from "../Reuseable Components/TaskList";
import SocietiesList from "../Reuseable Components/SocietyList";
import EventList from "../Reuseable Components/EventsList";
import { useDispatch, useSelector } from "react-redux";
import RandomImage from "../../Assets/Images/ProfilePic.jpg";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import { message } from "antd";
import { getuserRegisteredEvent } from "../../Actions/EventAction";
import ReusableProfile from "../ReusableProfile/ReusableProfile";
import { GetUserTasks } from "../../Actions/TaskActions";

const UserProfile = () => {
  const dispatch = useDispatch();

  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { user } = useSelector((state) => state.User);
  const { events } = useSelector((state) => state.getuserEvents);
  const { userTasks } = useSelector((state) => state.GetUserTask);

  useEffect(() => {
    if (error) {
      message["error"](error);
      dispatch(clearError());
    }
    if (user) {
      console.log(user)
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user, error]);

  useEffect(() => {
    if (error) {
      message["error"](error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getuserRegisteredEvent(user._id));
      dispatch(GetUserTasks(user._id))
    }
  }, [dispatch, user, error]);


  const TopBar = () => (
    <ProfileHeader
      name={user?.name || "John Doe"}
      department="Department of Computer Science"
      imageSrc={user?.avatar?.url}
    />
  );

  const MiddleComp = () => (
    <div>
      <div className="w-full mb-6">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          {/* Task lists: stacked on small screens, side by side on medium screens and above */}
          <TaskList title="TO DO" tasks={userTasks} />
          {/* <TaskList title="Done Tasks" tasks={doneTasks} /> */}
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

  const BottomComp = () => (
    <div className="w-full bg-gray-100 rounded-lg p-4 mb-6">
      <h4 className="text-lg font-medium mb-1 ml-4 text-gray-400">Upcoming Events</h4>
      {events && events.length > 0 ? (
        <EventList events={events} societies={societies} />
      ) : (
        <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
  <span className="material-icons text-gray-400">event_busy</span>
  <span>No upcoming events available.</span>
</p>
      )}
      {/* <button classname="">Register</button> */}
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
