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

const UserProfile = () => {
  const dispatch = useDispatch();

  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { user } = useSelector((state) => state.User);
  const { events } = useSelector((state) => state.getuserEvents);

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
    }
  }, [dispatch, user, error]);
  console.log("Events from Redux state:", events);

  const todoTasks = [
    "Create Posters for supporting Hackathon",
    "Brainstorm ideas for next event",
    "Contact Electrical Engineering department for inductions",
    "Arrange refreshments for seminar",
    "Arrange venue for welcome party",
  ];

  const doneTasks = [
    "Finalize guest speaker for seminar",
    "Reserve conference room",
    "Send out invitations",
  ];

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
          <TaskList title="TO DO" tasks={todoTasks} />
          <TaskList title="Done Tasks" tasks={doneTasks} />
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
    <div className="w-full mb-6">
      {events && events.length > 0 ? (
        <EventList events={events} societies={societies} />
      ) : (
        <p>No events available.</p>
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
