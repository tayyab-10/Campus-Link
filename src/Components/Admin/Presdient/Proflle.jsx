import React, { useEffect } from "react";
import Sidebar from "./Sidebar";

import { useDispatch, useSelector } from "react-redux";
import ProfileHeader from "../../Reuseable Components/UserProfileHeader";
import { message } from "antd";
import EventList from "../../Reuseable Components/EventsList";
import { clearError } from "../../../Actions/userActions";
import { getuserRegisteredEvent } from "../../../Actions/EventAction";
import ReusableProfile from "../../ReusableProfile/ReusableProfile";
import UserOptions from "./SpeedDial";

const AdminProfile = () => {
  const dispatch=useDispatch()
  const { error, loading, societies } = useSelector((state) => state.GetSocieties);
  const { user } = useSelector((state) => state.User);
  const { events } = useSelector((state) => state.getuserEvents);
  
  useEffect(() => {
    if (error) {
      message["error"](error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getuserRegisteredEvent(user._id));
    }
  }, [dispatch, user,error]);
  

  const topMembers = [
    { name: "Abdul Barr", role: "General Member" },
    { name: "Tayyab", role: "Campus Lead" },
    { name: "Salman", role: "Vice President" },
  ];


  const pastEvents = [
    { title: "Data Science Seminar", attendance: 400, date: "24/11/2024" },
    { title: "Generative AI Bootcamp", attendance: 300, date: "25/11/2024" },
    { title: "Annual Meetup", attendance: 200, date: "12/12/2024" },
  ];

  const TopBar = () => (
    <ProfileHeader
      name={user.name}
      department="Department of Computer Science"
      imageSrc={user.avatar.url}
    />
  );

  const MiddleComp = () => (
    <div>
      {/* Top Members Section */}
          
           <div className="w-[70%] pr-2 bg-gray-100 rounded-lg p-4 mr-3">
             <h2 className="text-lg font-medium mb-4 text-gray-400">Top Members</h2>
             <ul className="space-y-3 list-none">
                {topMembers.map((member, index) => (
                  <li key={index} className="border bg-white rounded-lg pl-4 mt-2 py-2 hover:translate-x-1 transition-transform duration-200 hover:bg-gray-300 hover:shadow-lg">
                    {member.name} - {member.role}
                  </li>
                ))}
              </ul>
            </div>
       
    </div>
  );

  const BottomComp = () => (
             <div>
              {/* Upcoming Events Section */}
              <div className="w-full mb-6">
              {events && events.length > 0 ? (
                <EventList events={events} societies={societies} />
                 ) : (
                 <p>No events available.</p>
                   )}
              </div>
      
              {/* Past Events Section */}
              <section className="w-full mb-6">
                <div className="bg-white shadow-md rounded-lg p-6">
                  <h2 className="text-lg font-bold mb-4">Past Events</h2>
                  <ul className="space-y-3">
                    {pastEvents.map((event, index) => (
                      <li key={index}>
                         {event.title} (Attendance: {event.attendance}) - {event.date}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
              </div>
  );
  return (
   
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
  );
};

export default AdminProfile;
