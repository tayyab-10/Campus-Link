import React, { useEffect } from 'react';
import Chart from 'chart.js/auto';
import Sidebar from './Sidebar';
import { useDispatch, useSelector } from 'react-redux';

const Dashboard = () => {
  const { societies } = useSelector((state) => state.GetSocieties);
  const societiesJoined = societies ? societies.length : 0;
  const { events } = useSelector((state) => state.getuserEvents);
  const upcomingEvents = events ? events.length : 0;

  // Dummy data for visualization
  const tasksCompleted = 20;
  const pendingTasks = 3;

  const tasksByMonth = [
    { name: 'Jan', count: 5 },
    { name: 'Feb', count: 3 },
    { name: 'Mar', count: 4 },
    { name: 'Apr', count: 7 },
  ];

  const tasksBySociety = [
    { name: 'Society A', count: 8 },
    { name: 'Society B', count: 6 },
    { name: 'Society C', count: 10 },
  ];

  const eventsBySociety = [
    { name: 'Society A', count: 4 },
    { name: 'Society B', count: 3 },
    { name: 'Society C', count: 5 },
  ];

  // Initialize charts with dummy data
  useEffect(() => {
    // Destroy existing charts if they exist
    const lineChartInstance = Chart.getChart('lineChart');
    if (lineChartInstance) lineChartInstance.destroy();

    const barChartInstance = Chart.getChart('barChart');
    if (barChartInstance) barChartInstance.destroy();

    const donutChartInstance = Chart.getChart('donutChart');
    if (donutChartInstance) donutChartInstance.destroy();

    // Line chart for tasks completed per month
    const ctxLine = document.getElementById('lineChart').getContext('2d');
    new Chart(ctxLine, {
      type: 'line',
      data: {
        labels: tasksByMonth.map((month) => month.name),
        datasets: [
          {
            label: 'Tasks Completed',
            data: tasksByMonth.map((month) => month.count),
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    // Bar chart for tasks completed per society
    const ctxBar = document.getElementById('barChart').getContext('2d');
    new Chart(ctxBar, {
      type: 'bar',
      data: {
        labels: tasksBySociety.map((society) => society.name),
        datasets: [
          {
            label: 'Tasks Completed',
            data: tasksBySociety.map((society) => society.count),
            backgroundColor: '#60a5fa',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    // Donut chart for events attended per society
    const ctxDonut = document.getElementById('donutChart').getContext('2d');
    new Chart(ctxDonut, {
      type: 'doughnut',
      data: {
        labels: eventsBySociety.map((society) => society.name),
        datasets: [
          {
            label: 'Events Attended',
            data: eventsBySociety.map((society) => society.count),
            backgroundColor: ['#3b82f6', '#34d399', '#fbbf24'],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  }, []);

  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
      <div className="h-96">
        <Sidebar />
      </div>
      <div className="flex-1 p-6 space-y-6 bg-gray-50 min-h-screen">
        <h1 className="text-2xl md:text-3xl font-semibold mb-4">Overview</h1>

        {/* Stats Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-4 md:p-6 bg-blue-100 rounded-lg text-center shadow-md">
            <p className="text-xs md:text-sm font-medium text-gray-600">Total Societies Joined</p>
            <p className="text-xl md:text-3xl font-bold text-blue-700">{societiesJoined}</p>
          </div>
          <div className="p-4 md:p-6 bg-blue-100 rounded-lg text-center shadow-md">
            <p className="text-xs md:text-sm font-medium text-gray-600">Total Tasks Completed</p>
            <p className="text-xl md:text-3xl font-bold text-blue-700">{tasksCompleted}</p>
          </div>
          <div className="p-4 md:p-6 bg-blue-100 rounded-lg text-center shadow-md">
            <p className="text-xs md:text-sm font-medium text-gray-600">Pending Tasks</p>
            <p className="text-xl md:text-3xl font-bold text-blue-700">{pendingTasks}</p>
          </div>
          <div className="p-4 md:p-6 bg-blue-100 rounded-lg text-center shadow-md">
            <p className="text-xs md:text-sm font-medium text-gray-600">Upcoming Events</p>
            <p className="text-xl md:text-3xl font-bold text-blue-700">{upcomingEvents}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="flex flex-col space-y-6">
          {/* Line Chart for Tasks by Month */}
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 h-60 md:h-80">
            <h2 className="text-md md:text-lg font-semibold mb-4">Total Tasks Completed per Month</h2>
            <canvas id="lineChart"></canvas>
          </div>

          {/* Bar and Donut Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Bar Chart for Tasks by Society */}
            <div className="bg-white rounded-lg shadow-md p-4 md:p-6 h-60 md:h-80">
              <h2 className="text-md md:text-lg font-semibold mb-4">Tasks Completed per Society</h2>
              <canvas id="barChart"></canvas>
            </div>

            {/* Donut Chart for Events by Society */}
            <div className="bg-white rounded-lg shadow-md p-4 md:p-6 h-60 md:h-80">
              <h2 className="text-md md:text-lg font-semibold mb-4">Events Attended per Society</h2>
              <canvas id="donutChart"></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
