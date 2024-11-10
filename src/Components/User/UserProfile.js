import React, { useEffect } from "react";
import Sidebar from "./Sidebar";
import ProfileHeader from "../Reuseable Components/UserProfileHeader";
import TaskList from "../Reuseable Components/TaskList";
import SocietiesList from "../Reuseable Components/SocietyList";
import EventList from "../Reuseable Components/EventsList";
import { useDispatch, useSelector } from "react-redux";

import { getUserSocieties } from "../../Actions/societyactions";


const UserProfile = () => {
  const dispatch = useDispatch();
  

  const { error, loading, societies } = useSelector((state) => state.GetSocieties);
  const { user } = useSelector((state) => state.User);


  useEffect(() => {
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user]);

  const todoTasks = [
    "Create Posters for supporting Hackathon",
    "Brainstorm ideas for next event",
    "Contact Electrical Engineering department for inductions",
    "Arrange refreshments for seminar",
    "Arrange venue for welcome party"
  ];

  const doneTasks = [
    "Finalize guest speaker for seminar",
    "Reserve conference room",
    "Send out invitations"
  ];

  const events = [
    { name: "Software Square - Data Science Seminar", date: "15-10-24" },
    { name: "MLSA Society - Annual Get Together", date: "20-10-24" }
  ];

  return (
    <div className="flex flex-row bg-gray-100 min-h-screen">
      <div className="h-96">
        <Sidebar />
      </div>
      <div className="flex-1 p-8">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-6xl mx-auto">
          <ProfileHeader
            name={user?.name || "Ashhad Mazhar"}
            department={user?.department || "Department of Computer Science"}
            imageSrc={user?.profileImage || "path/to/your/profile-image.jpg"} // Ensure this path is valid or fetch dynamically
          />
          <div className="w-full mb-6">
            <div className="flex justify-between">
              <TaskList title="TO DO" tasks={todoTasks} />
              <TaskList title="Done Tasks" tasks={doneTasks} />
            </div>
          </div>
          <div className="w-full mb-6">
            {loading ? (
              <p>Loading societies...</p> // Optional loading indicator
            ) : (
              <SocietiesList societies={societies} /> // Make sure societies is in the expected format
            )}
          </div>
          <EventList events={events} />
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
