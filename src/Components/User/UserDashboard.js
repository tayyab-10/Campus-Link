import Sidebar from "./Sidebar";
import StatBox from "../StatBox/StatBox";
import ChartComponent from "../ChartComponent/ChartComponent";
import DashboardWrapper from "../ReusableDashboard/ReusableDashboard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { clearError, getSocieties } from "../../Actions/societyactions";
import { getuserRegisteredEvent } from "../../Actions/EventAction";
import Loader from "../Loader/Loader";
import { message } from "antd";
import { GetUserTasks } from "../../Actions/TaskActions";

const Dashboard = () => {
  const dispatch = useDispatch();

  const { societies, error, loading } = useSelector((state) => state.GetSocieties);
  const societiesJoined = societies ? societies.length : 0;

  const { events } = useSelector((state) => state.getuserEvents);
  const upcomingEvents = events ? events.length : 0;

  const { user } = useSelector((state) => state.User);
  const { userTasks } = useSelector((state) => state.GetUserTask);

  // State variables for tracking tasks
  const [tasksCompleted, setTasksCompleted] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    dispatch(getSocieties());
  }, [error, dispatch]);

  useEffect(() => {
    if (user) {
      dispatch(getuserRegisteredEvent(user._id));
      dispatch(GetUserTasks(user._id));
    }
  }, [dispatch, user]);
  

  // Update task counts whenever `userTasks` changes
  useEffect(() => {
    if (userTasks) {
      const completed = userTasks.filter((task) => task.status === "completed").length;
      const pending = userTasks.filter(
        (task) => task.status === "pending" || task.status === "in progress"
      ).length;
    
      setTasksCompleted(completed);
      setPendingTasks(pending);
    } else {
      // Handle the case where userTasks is not an array
      console.log("Note etenede")
      setTasksCompleted(0);
      setPendingTasks(0);
    }
  }, [userTasks]);

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  
  const tasksByMonth = Array(12).fill(0); // Initialize array for 12 months
  
  userTasks
    .filter((task) => task.status === "completed") // Filter completed tasks
    .forEach((task) => {
      const completionDate = new Date(task.updatedAt);
      const monthIndex = completionDate.getMonth(); // 0-11 for months
      tasksByMonth[monthIndex]++; // Increment task count for the month
    });
  
  const chartData = months.map((month, index) => ({
    name: month,
    count: tasksByMonth[index],
  }));
  
  const tasksPerSociety = societies.map((society) => {
    // Filter tasks related to this society
    const societyTasks = userTasks.filter(
      (task) => task.teamId === society.teamId._id && task.status === "completed"
    );
    console.log("The tasks lengtrh is",societyTasks.length)
    return {
      name: society.societyId.name, // Society name
      count: societyTasks.length, // Count of completed tasks
    };
  });
  

  const eventsBySociety = [
    { name: "Society A", count: 4 },
    { name: "Society B", count: 3 },
    { name: "Society C", count: 5 },
  ];

  const TopComponent = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox title="Total Societies Joined" desc={societiesJoined} />
      <StatBox title="Total Tasks Completed" desc={tasksCompleted} />
      <StatBox title="Pending Tasks" desc={pendingTasks} />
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
  labels={chartData.map((data) => data.name)} // Month names
  data={chartData.map((data) => data.count)} // Task counts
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
          Tasks Completed per Society
        </h2>
        <ChartComponent
  id="barChart"
  type="bar"
  labels={tasksPerSociety.map((society) => society.name)}
  data={tasksPerSociety.map((society) => society.count)}
  label="Tasks Completed"
  backgroundColors="#60a5fa"
/>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 h-96">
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

export default Dashboard;
