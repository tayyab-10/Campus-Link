import React, { useEffect } from "react";
import Sidebar from "./Sidebar";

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

const AdminProfile = () => {
  const dispatch=useDispatch()
  const { error, loading, societies } = useSelector((state) => state.GetSocieties);
  const { user } = useSelector((state) => state.User);
  const { events } = useSelector((state) => state.getuserEvents);
  const {filteredMembers: Leads } = useSelector(
    (state) => state.GetSocietyMembers
  );
  const societyId=getSelectedSociety()
  
  useEffect(() => {
    if (error) {
      message["error"](error);
      dispatch(clearError());
    }
      if (societyId) {
        dispatch(getSocietyMembers(societyId, "lead"));
        dispatch(getAllSocietyEvents(societyId));
      } else {
        message.warning("Society ID is not available.");
      }
  }, [dispatch, societies]);
  

  const TopBar = () => (
    <ProfileHeader
      name={user.name}
      // role={"President"}
      department={`Department of ${user.department}`}
      imageSrc={user.avatar.url}
    />
  );

  const MiddleComp = () => (
    <div>
      {/* Top Members Section */}
          
      <div className="w-full lg:ml-0 lg:w-full sm:w-3/4 md:w-2/3 mx-auto bg-gray-100 rounded-lg p-4 mb-6">
             <h2 className="text-lg font-medium mb-4 text-gray-400">Team Leads</h2>
             <ul className="space-y-3 list-none">
                {Leads && Leads.map((member, index) => (
                  <li key={index} className="border bg-white rounded-lg pl-4 mt-2 py-2 hover:translate-x-1 transition-transform duration-200 hover:bg-gray-300 hover:shadow-lg">
                   <span className="font-medium">{member.userId?.name}</span> - {member.role} of{" "}
                    <span className="text-blue-500 font-semibold">
                        {member.teamId?.name}
                      </span>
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
  return (
    <>
    {loading ? (<Loader/>):(
  <div className="flex flex-row bg-gray-100 min-h-screen">
  <UserOptions/>
  <div className="h-96">
    <Sidebar />
  </div>
  <ReusableProfile
    TopBar={TopBar}
    MiddleComp={MiddleComp}
    BottomComp={BottomComp}
  />
</div>
    )} 
    </>
  );
};

export default AdminProfile;
