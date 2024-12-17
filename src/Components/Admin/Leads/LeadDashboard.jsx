import React, { useEffect } from 'react';
import Chart from 'chart.js/auto';
import Sidebar from './Sidebar';
import { useSelector } from 'react-redux';


import Loader from '../../Loader/Loader';
import ChartComponent from '../../ChartComponent/ChartComponent';
import DashboardWrapper from '../../ReusableDashboard/ReusableDashboard';
import StatBox from '../../StatBox/StatBox';

const LeadDashboard = () => {

  const { events,loading} = useSelector((state) => state.getuserEvents);
  const upcomingEvents = events ? events.length : 0;

  // Dummy data for visualization
  const tasksCompleted = 20;
  

  const tasksByMonth = [
    { name: 'Jan', count: 5 },
    { name: 'Feb', count: 3 },
    { name: 'Mar', count: 4 },
    { name: 'Apr', count: 7 },
  ];

  const tasksBySociety = [
    { name: 'Tayyab', count: 8 },
    { name: 'Salman', count: 6 },
    { name: 'Ashhad', count: 10 },
    { name: 'Barr', count: 4 },
  ];

  const eventsBySociety = [
    { name: 'Tayyab', count: 1 },
    { name: 'Salman', count: 2 },
    { name: 'Ashhad', count: 3 },
    { name: 'Barr', count: 4 },
  ];

  const TopComponent = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox title="Total Team Members" desc="5" />
      <StatBox title="Pending Tasks" desc="6" />
      <StatBox title="Completed Tasks" desc='4' />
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
          Tasks Completed per Member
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
          Pending Tasks per Member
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

export default LeadDashboard;
