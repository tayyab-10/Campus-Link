import React, { useEffect } from 'react';
import Chart from 'chart.js/auto';
import Sidebar from './Sidebar';
import { useDispatch, useSelector } from 'react-redux';
import DashboardWrapper from '../../ReusableDashboard/ReusableDashboard';
import ChartComponent from '../../ChartComponent/ChartComponent';
import StatBox from '../../StatBox/StatBox';
import Loader from '../../Loader/Loader';
import { getSocietyMembers } from '../../../Actions/societyactions';
import { message } from 'antd';

const AdminDashboard = () => {
   const dispatch=useDispatch()
  const { events,loading} = useSelector((state) => state.getuserEvents);
  const {members,filteredMembers: Leads } = useSelector(
    (state) => state.GetSocietyMembers
  );
  const { error,societies } = useSelector((state) => state.GetSocieties);
  const now = new Date();

  const upcomingEvents = events?.filter(event => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate >= now; 
  }).length;

  useEffect(() => {
    if (societies && societies.length > 0) {
      const societyId = societies[0]?.societyId._id;
      if (societyId) {
        dispatch(getSocietyMembers(societyId));
        dispatch(getSocietyMembers(societyId,"lead"));
      } else {
        message.warning("Society ID is not available.");
      }
    }
  }, [dispatch, societies]);
  const tasksByMonth = [
    { name: 'Jan', count: 5 },
    { name: 'Feb', count: 3 },
    { name: 'Mar', count: 4 },
    { name: 'Apr', count: 7 },
  ];

  const tasksBySociety = [
    { name: 'Public Relations', count: 8 },
    { name: 'Techniqal Team', count: 2 },
    { name: 'Management Team', count: 5 },
    { name: 'Social Media Team', count: 9 },
  ];

  const eventsBySociety = [
    { name: '2022', count: 4 },
    { name: '2023', count: 3 },
    { name: '2024', count: 5 },
  ];

  const TopComponent = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox title="Total Members" desc={members.length} />
      <StatBox title="Total No of Leads" desc={Leads.length} />
      {/* <StatBox title="Pending Tasks" desc={pendingTasks} /> */}
      <StatBox title="Upcoming Events" desc={upcomingEvents} />
    </div>
  );

  const MiddleComponent = () => (
    <div className="bg-white rounded-lg shadow-md p-6 h-96">
      <h2 className="text-lg font-semibold mb-4">
        Total Tasks Completed per Month
      </h2>
      <ChartComponent
        id="lineChart"
        type="line"
        labels={tasksByMonth.map((month) => month.name)}
        data={tasksByMonth.map((month) => month.count)}
        label="Tasks Completed"
        backgroundColors="rgba(59, 130, 246, 0.1)"
        fill={true}
      />
    </div>
  );

  const BottomComponent = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-md p-6 h-96">
        <h2 className="text-lg font-semibold mb-4">
          Tasks Completed per Teams
        </h2>
        <ChartComponent
          id="barChart"
          type="bar"
          labels={tasksBySociety.map((society) => society.name)}
          data={tasksBySociety.map((society) => society.count)}
          label="Tasks Completed"
          backgroundColors="#60a5fa"
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 h-96">
        <h2 className="text-lg font-semibold mb-4">
          Events Organised per Year
        </h2>
        <ChartComponent
          id="donutChart"
          type="doughnut"
          labels={eventsBySociety.map((society) => society.name)}
          data={eventsBySociety.map((society) => society.count)}
          label="Events Attended"
          backgroundColors={["#3b82f6", "#34d399", "#fbbf24"]}
        />
      </div>
    </div>
  )

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col lg:flex-row bg-gray-100 min-h-screen">
          <div className="lg:w-1/4">
            <Sidebar />
          </div>

          <div className="flex-1 p-4 lg:p-6 space-y-6 min-h-screen">
            <DashboardWrapper
              TopComponent={TopComponent}
              MiddleComponent={MiddleComponent}
              BottomComponent={BottomComponent}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default AdminDashboard;

// <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
//   <div className="h-96">
//     <Sidebar />
//   </div>
//   <div className="flex-1 p-6 space-y-6 bg-gray-50 min-h-screen">
//     <h1 className="text-2xl md:text-3xl font-semibold mb-4">Overview</h1>

//     {/* Stats Boxes */}
//     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//       <div className="p-4 md:p-6 bg-blue-100 rounded-lg text-center shadow-md">
//         <p className="text-xs md:text-sm font-medium text-gray-600">Total Members</p>
//         <p className="text-xl md:text-3xl font-bold text-blue-700">100</p>
//       </div>
//       <div className="p-4 md:p-6 bg-blue-100 rounded-lg text-center shadow-md">
//         <p className="text-xs md:text-sm font-medium text-gray-600">Total No of leads</p>
//         <p className="text-xl md:text-3xl font-bold text-blue-700">4</p>
//       </div>
//       <div className="p-4 md:p-6 bg-blue-100 rounded-lg text-center shadow-md">
//         <p className="text-xs md:text-sm font-medium text-gray-600">Upcoming Events</p>
//         <p className="text-xl md:text-3xl font-bold text-blue-700">{upcomingEvents}</p>
//       </div>
//     </div>

//     {/* Charts */}
//     <div className="flex flex-col space-y-6">
//       {/* Line Chart for Tasks by Month */}
//       <div className="bg-white rounded-lg shadow-md p-4 md:p-6 h-60 md:h-80">
//         <h2 className="text-md md:text-lg font-semibold mb-4">Total Tasks Completed per Month</h2>
//         <canvas id="lineChart"></canvas>
//       </div>

//       {/* Bar and Donut Charts */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Bar Chart for Tasks by Society */}
//         <div className="bg-white rounded-lg shadow-md p-4 md:p-6 h-60 md:h-80">
//           <h2 className="text-md md:text-lg font-semibold mb-4">Total No. of Events Per Month</h2>
//           <canvas id="barChart"></canvas>
//         </div>

//         {/* Donut Chart for Events by Society */}
//         <div className="bg-white rounded-lg shadow-md p-4 md:p-6 h-60 md:h-80">
//           <h2 className="text-md md:text-lg font-semibold mb-4">Total Visits </h2>
//           <canvas id="donutChart"></canvas>
//         </div>
//       </div>
//     </div>
//   </div>
// </div>