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
      role="Graphic Team Lead"
      email="lead@gmail.com"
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









// import React from "react";

// const LeadProfile = () => {
//   // Dummy data (replace with actual API data)
//   const leadData = {
//     name: "John Doe",
//     role: "Graphic Team Lead",
//     society: "Design Society",
//     email: "john.doe@example.com",
//     photo: "https://via.placeholder.com/150",
//     about:
//       "Passionate graphic designer with 5+ years of experience in creative design. Loves turning ideas into visually compelling stories.",
//     achievements: [
//       "Designed 30+ event posters in 2023",
//       "Led the team for annual fest branding",
//       "Developed society's branding guidelines",
//     ],
//     tasks: [
//       { task: "Poster design for annual meetup", deadline: "2024-11-30", status: "In Progress" },
//       { task: "Event banners for cultural fest", deadline: "2024-12-10", status: "Completed" },
//     ],
//     feedback: [
//       { reviewer: "Admin", comment: "Exceptional work on event branding!" },
//       { reviewer: "Team Member", comment: "Always helpful and creative under pressure." },
//     ],
//   };

//   return (
//     <div className="container mx-auto px-6 py-8 bg-white shadow-md rounded-lg">
//       {/* Header Section */}
//       <div className="flex items-center space-x-6">
//         <img
//           src={leadData.photo}
//           alt={`${leadData.name}'s Profile`}
//           className="w-32 h-32 rounded-full shadow-lg"
//         />
//         <div>
//           <h1 className="text-3xl font-bold text-blue-500">{leadData.name}</h1>
//           <p className="text-lg text-gray-600">{leadData.role}</p>
//           <p className="text-sm text-gray-500">{leadData.society}</p>
//           <p className="text-sm text-gray-500">{leadData.email}</p>
//         </div>
//       </div>

//       {/* About Section */}
//       <div className="mt-8">
//         <h2 className="text-2xl font-bold text-blue-500 mb-4">About the Lead</h2>
//         <p className="text-gray-700">{leadData.about}</p>
//       </div>

//       {/* Achievements Section */}
//       <div className="mt-8">
//         <h2 className="text-2xl font-bold text-blue-500 mb-4">Achievements & Contributions</h2>
//         <ul className="list-disc pl-5 text-gray-700">
//           {leadData.achievements.map((achievement, index) => (
//             <li key={index}>{achievement}</li>
//           ))}
//         </ul>
//       </div>

//       {/* Tasks Section */}
//       <div className="mt-8">
//         <h2 className="text-2xl font-bold text-blue-500 mb-4">Deadlines & Status</h2>
//         <table className="w-full table-auto border-collapse border border-gray-300">
//           <thead>
//             <tr className="bg-blue-100">
//               <th className="border border-gray-300 px-4 py-2 text-left">Task</th>
//               <th className="border border-gray-300 px-4 py-2 text-left">Deadline</th>
//               <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {leadData.tasks.map((task, index) => (
//               <tr key={index}>
//                 <td className="border border-gray-300 px-4 py-2">{task.task}</td>
//                 <td className="border border-gray-300 px-4 py-2">{task.deadline}</td>
//                 <td className="border border-gray-300 px-4 py-2">{task.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Feedback Section */}
//       <div className="mt-8">
//         <h2 className="text-2xl font-bold text-blue-500 mb-4">Feedback & Performance</h2>
//         <div className="space-y-4">
//           {leadData.feedback.map((item, index) => (
//             <div key={index} className="p-4 bg-gray-100 rounded-md shadow-md">
//               <p className="text-gray-700">
//                 <span className="font-bold">{item.reviewer}:</span> {item.comment}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeadProfile;
