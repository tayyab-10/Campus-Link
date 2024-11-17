// import React, { useEffect } from 'react';
// import Chart from 'chart.js/auto';
// import Sidebar from './Sidebar';

// const Dashboard = () => {
//   // Dummy data for visualization
//   const societiesJoined = 5;
//   const tasksCompleted = 20;
//   const pendingTasks = 3;
//   const upcomingEvents = 2;

//   const tasksByMonth = [
//     { name: 'Jan', count: 5 },
//     { name: 'Feb', count: 3 },
//     { name: 'Mar', count: 4 },
//     { name: 'Apr', count: 7 },
//   ];

//   const tasksBySociety = [
//     { name: 'Society A', count: 8 },
//     { name: 'Society B', count: 6 },
//     { name: 'Society C', count: 10 },
//   ];

//   const eventsBySociety = [
//     { name: 'Society A', count: 4 },
//     { name: 'Society B', count: 3 },
//     { name: 'Society C', count: 5 },
//   ];

//   // Initialize charts with dummy data
//   useEffect(() => {

//   // Destroy existing charts if they exist
//   const lineChartInstance = Chart.getChart('lineChart'); // Check if the chart exists
//   if (lineChartInstance) {
//     lineChartInstance.destroy(); // Destroy if it does
//   }

//   const barChartInstance = Chart.getChart('barChart'); // Check if the chart exists
//   if (barChartInstance) {
//     barChartInstance.destroy(); // Destroy if it does
//   }

//   const donutChartInstance = Chart.getChart('donutChart'); // Check if the chart exists
//   if (donutChartInstance) {
//     donutChartInstance.destroy(); // Destroy if it does
//   }

//     // Line chart for tasks completed per month
//     const ctxLine = document.getElementById('lineChart').getContext('2d');
//     new Chart(ctxLine, {
//       type: 'line',
//       data: {
//         labels: tasksByMonth.map(month => month.name),
//         datasets: [
//           {
//             label: 'Tasks Completed',
//             data: tasksByMonth.map(month => month.count),
//             borderColor: '#3b82f6',
//             backgroundColor: 'rgba(59, 130, 246, 0.1)',
//             fill: true,
//           },
//         ],
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//       },
//     });

//     // Bar chart for tasks completed per society
//     const ctxBar = document.getElementById('barChart').getContext('2d');
//     new Chart(ctxBar, {
//       type: 'bar',
//       data: {
//         labels: tasksBySociety.map(society => society.name),
//         datasets: [
//           {
//             label: 'Tasks Completed',
//             data: tasksBySociety.map(society => society.count),
//             backgroundColor: '#60a5fa',
//           },
//         ],
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//       },
//     });

//     // Donut chart for events attended per society
//     const ctxDonut = document.getElementById('donutChart').getContext('2d');
//     new Chart(ctxDonut, {
//       type: 'doughnut',
//       data: {
//         labels: eventsBySociety.map(society => society.name),
//         datasets: [
//           {
//             label: 'Events Attended',
//             data: eventsBySociety.map(society => society.count),
//             backgroundColor: ['#3b82f6', '#34d399', '#fbbf24'],
//           },
//         ],
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//       },
//     });
//   }, []);

//   return (
//     <div className="flex flex-row bg-gray-100 min-h-screen">
//       <div className="h-96">
//         <Sidebar />
//       </div>
//     <div className="flex-1 p-6 space-y-6 bg-gray-50 min-h-screen">
//       <h1 className="text-3xl font-semibold mb-4">Overview</h1>

//       {/* Stats Boxes */}
//       <div className="grid grid-cols-4 gap-6">
//         <div className="p-6 bg-blue-100 rounded-lg text-center shadow-md">
//           <p className="text-sm font-medium text-gray-600">Total Societies Joined</p>
//           <p className="text-3xl font-bold text-blue-700">{societiesJoined}</p>
//         </div>
//         <div className="p-6 bg-blue-100 rounded-lg text-center shadow-md">
//           <p className="text-sm font-medium text-gray-600">Total Tasks Completed</p>
//           <p className="text-3xl font-bold text-blue-700">{tasksCompleted}</p>
//         </div>
//         <div className="p-6 bg-blue-100 rounded-lg text-center shadow-md">
//           <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
//           <p className="text-3xl font-bold text-blue-700">{pendingTasks}</p>
//         </div>
//         <div className="p-6 bg-blue-100 rounded-lg text-center shadow-md">
//           <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
//           <p className="text-3xl font-bold text-blue-700">{upcomingEvents}</p>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="flex flex-col">
//         {/* Line Chart for Tasks by Month */}
//         <div className="bg-white rounded-lg shadow-md p-6 h-80 mb-10">
//           <h2 className="text-lg font-semibold mb-4">Total Tasks Completed per Month</h2>
//           <canvas id="lineChart"></canvas>
//         </div>

//         {/* Bar and Donut Charts */}
//         <div className="grid grid-cols-2 gap-6">
//           {/* Bar Chart for Tasks by Society */}
//           <div className="bg-white rounded-lg shadow-md p-6 h-80">
//             <h2 className="text-lg font-semibold mb-4">Tasks Completed per Society</h2>
//             <canvas id="barChart" ></canvas>
//           </div>

//           {/* Donut Chart for Events by Society */}
//           <div className="bg-white rounded-lg shadow-md p-6 h-80">
//             <h2 className="text-lg font-semibold mb-4">Events Attended per Society</h2>
//             <canvas id="donutChart"  style={{ width: '90%', height: '200px' }}></canvas>
//           </div>
//         </div>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default Dashboard;

// import React, { useEffect, useState } from 'react';
// import Chart from 'chart.js/auto';
// import Sidebar from './Sidebar';

// const UserDashboard = () => {
//   const [societiesJoined, setSocietiesJoined] = useState(0);
//   const [tasksCompleted, setTasksCompleted] = useState(0);
//   const [pendingTasks, setPendingTasks] = useState(0);
//   const [upcomingEvents, setUpcomingEvents] = useState(0);
//   const [tasksByMonth, setTasksByMonth] = useState([]);
//   const [tasksBySociety, setTasksBySociety] = useState([]);
//   const [eventsBySociety, setEventsBySociety] = useState([]);

//   // Fetch data from the backend
//   useEffect(() => {
//     // Replace with actual API calls
//     const fetchData = async () => {
//       // Example of fetching dashboard metrics
//       const res = await fetch('/api/dashboard-data');
//       const data = await res.json();

//       // Set state based on fetched data
//       setSocietiesJoined(data.societiesJoined || 0);
//       setTasksCompleted(data.tasksCompleted || 0);
//       setPendingTasks(data.pendingTasks || 0);
//       setUpcomingEvents(data.upcomingEvents || 0);

//       // Example: Set chart data for tasks by month and tasks by society
//       setTasksByMonth(data.tasksByMonth || []);
//       setTasksBySociety(data.tasksBySociety || []);
//       setEventsBySociety(data.eventsBySociety || []);
//     };

//     fetchData();
//   }, []);

//   // Initialize charts when data is loaded
//   useEffect(() => {
//     // Line chart for tasks completed per month
//     const ctxLine = document.getElementById('lineChart').getContext('2d');
//     new Chart(ctxLine, {
//       type: 'line',
//       data: {
//         labels: tasksByMonth.map(month => month.name), // e.g., ['Jan', 'Feb', 'Mar']
//         datasets: [
//           {
//             label: 'Tasks Completed',
//             data: tasksByMonth.map(month => month.count),
//             borderColor: 'rgba(75, 192, 192, 1)',
//             fill: false,
//           },
//         ],
//       },
//     });

//     // Bar chart for tasks completed per society
//     const ctxBar = document.getElementById('barChart').getContext('2d');
//     new Chart(ctxBar, {
//       type: 'bar',
//       data: {
//         labels: tasksBySociety.map(society => society.name),
//         datasets: [
//           {
//             label: 'Tasks Completed',
//             data: tasksBySociety.map(society => society.count),
//             backgroundColor: ['#93c5fd', '#6ee7b7', '#9ca3af', '#60a5fa'],
//           },
//         ],
//       },
//     });

//     // Donut chart for events attended per society
//     const ctxDonut = document.getElementById('donutChart').getContext('2d');
//     new Chart(ctxDonut, {
//       type: 'doughnut',
//       data: {
//         labels: eventsBySociety.map(society => society.name),
//         datasets: [
//           {
//             label: 'Events Attended',
//             data: eventsBySociety.map(society => society.count),
//             backgroundColor: ['#60a5fa', '#6ee7b7', '#9ca3af', '#93c5fd'],
//           },
//         ],
//       },
//     });
//   }, [tasksByMonth, tasksBySociety, eventsBySociety]);

//   return (
//     <div className="flex flex-row bg-gray-100 min-h-screen">
//       <div className="h-96">
//         <Sidebar />
//       </div>
//     <div className="flex-1 p-6 space-y-6">
//       <h1 className="text-2xl font-semibold">Overview</h1>

//       {/* Stats Boxes */}
//       <div className="grid grid-cols-4 gap-4">
//         <div className="p-4 bg-blue-100 rounded-md text-center">
//           <p className="text-sm font-medium text-gray-500">Total Societies Joined</p>
//           <p className="text-2xl font-semibold">{societiesJoined}</p>
//         </div>
//         <div className="p-4 bg-blue-100 rounded-md text-center">
//           <p className="text-sm font-medium text-gray-500">Total Tasks Completed</p>
//           <p className="text-2xl font-semibold">{tasksCompleted}</p>
//         </div>
//         <div className="p-4 bg-blue-100 rounded-md text-center">
//           <p className="text-sm font-medium text-gray-500">Pending Tasks</p>
//           <p className="text-2xl font-semibold">{pendingTasks}</p>
//         </div>
//         <div className="p-4 bg-blue-100 rounded-md text-center">
//           <p className="text-sm font-medium text-gray-500">Upcoming Events</p>
//           <p className="text-2xl font-semibold">{upcomingEvents}</p>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-2 gap-4">
//         {/* Line Chart for Tasks by Month */}
//         <div className="bg-white rounded-md shadow-md p-4">
//           <h2 className="text-lg font-semibold mb-2">Total Tasks Completed per Month</h2>
//           <canvas id="lineChart"></canvas>
//         </div>

//         {/* Bar and Donut Charts */}
//         <div className="grid grid-cols-2 gap-4">
//           {/* Bar Chart for Tasks by Society */}
//           <div className="bg-white rounded-md shadow-md p-4">
//             <h2 className="text-lg font-semibold mb-2">Tasks Completed per Society</h2>
//             <canvas id="barChart"></canvas>
//           </div>

//           {/* Donut Chart for Events by Society */}
//           <div className="bg-white rounded-md shadow-md p-4">
//             <h2 className="text-lg font-semibold mb-2">Events Attended per Society</h2>
//             <canvas id="donutChart"></canvas>
//           </div>
//         </div>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default UserDashboard;

// src/pages/Dashboard.js
import Sidebar from "./Sidebar";
import StatBox from "../StatBox/StatBox";
import ChartComponent from "../ChartComponent/ChartComponent";
import DashboardWrapper from "../ReusableDashboard/ReusableDashboard";

const Dashboard = () => {
  const societiesJoined = 5;
  const tasksCompleted = 20;
  const pendingTasks = 3;
  const upcomingEvents = 2;

  const tasksByMonth = [
    { name: "Jan", count: 5 },
    { name: "Feb", count: 3 },
    { name: "Mar", count: 4 },
    { name: "Apr", count: 7 },
  ];

  const tasksBySociety = [
    { name: "Society A", count: 8 },
    { name: "Society B", count: 6 },
    { name: "Society C", count: 10 },
  ];

  const eventsBySociety = [
    { name: "Society A", count: 4 },
    { name: "Society B", count: 3 },
    { name: "Society C", count: 5 },
  ];

  const TopComponent = () => (
    <div className="grid grid-cols-4 gap-6">
      <StatBox title="Total Societies Joined" desc={societiesJoined} />
      <StatBox title="Total Tasks Completed" desc={tasksCompleted} />
      <StatBox title="Pending Tasks" desc={pendingTasks} />
      <StatBox title="Upcoming Events" desc={upcomingEvents} />
    </div>
  );

  const MiddleComponent = () => (
    <div className="bg-white rounded-lg shadow-md p-6 h-80">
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
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-md p-6 h-80">
        <h2 className="text-lg font-semibold mb-4">
          Tasks Completed per Society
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

      <div className="bg-white rounded-lg shadow-md p-6 h-80">
        <h2 className="text-lg font-semibold mb-4">
          Events Attended per Society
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
  );

  return (
    <div className="flex flex-row bg-gray-100 min-h-screen">
      <div className="h-96">
        <Sidebar />
      </div>

      <div className="flex-1 p-6 space-y-6  min-h-screen">
        <h1 className="text-3xl font-semibold mb-4">Overview</h1>

        <DashboardWrapper
          TopComponent={TopComponent}
          MiddleComponent={MiddleComponent}
          BottomComponent={BottomComponent}
        />
      </div>
    </div>
  );
};

export default Dashboard;
