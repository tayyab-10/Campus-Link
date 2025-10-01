import StatBox from "../StatBox/StatBox";
import ChartComponent from "../ChartComponent/ChartComponent";
import DashboardWrapper from "../ReusableDashboard/ReusableDashboard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  clearError,
  getSocieties,
  getUserSocieties,
} from "../../Actions/societyactions";
import { useNavigate } from "react-router-dom";
import {
  getEventsAttendedPerSociety,
  getuserRegisteredEvent,
} from "../../Actions/EventAction";
import Loader from "../Loader/Loader";
import { message } from "antd";
import {
  GetUserTasks,
  getUserTasksPerSociety,
} from "../../Actions/TaskActions";
import { getUserConnectedTeams } from "../../Actions/TeamActions";
import ReusableSidebar from "../Reuseable Components/ReusableSidebar";
import { UserSidebarItems } from "../../Constants/UserConstants";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { societies, error, loading } = useSelector((state) => state.GetSocieties);
  const { events, error: eventsError } = useSelector((state) => state.getuserEvents);
  const { userTasks, error: tasksError } = useSelector((state) => state.GetUserTask);
  const { teams: userTeams, error: teamsError } = useSelector((state) => state.CreateTeams);
  const { societies: eventsperSociety, error: registeredEventsError } = useSelector((state) => state.GetuserREgisterEvents);
  const { user, error: userError } = useSelector((state) => state.User);
  const societiesJoined = societies ? societies.length : 0;


  const upcomingEvents = events ? events.length : 0;
  
  const { tasks } = useSelector((state) => state.TasksCompletedPerMember);
 
  // State variables for tracking tasks
  const [tasksCompleted, setTasksCompleted] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);


  // Societies error
  useEffect(() => {
    if (error) {
      const errorMessage = typeof error === "string" ? error : error.message || "Something went wrong";
      message.error(errorMessage);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  // Events error
  useEffect(() => {
    if (eventsError) {
      const errorMessage = typeof eventsError === "string" ? eventsError : eventsError.message || "Something went wrong (events)";
      message.error(errorMessage);
      dispatch(clearError());
    }
  }, [eventsError, dispatch]);

  // Tasks error
  useEffect(() => {
    if (tasksError) {
      const errorMessage = typeof tasksError === "string" ? tasksError : tasksError.message || "Something went wrong (tasks)";
      message.error(errorMessage);
      dispatch(clearError());
    }
  }, [tasksError, dispatch]);

  // Teams error
  useEffect(() => {
    if (teamsError) {
      const errorMessage = typeof teamsError === "string" ? teamsError : teamsError.message || "Something went wrong (teams)";
      message.error(errorMessage);
      dispatch(clearError());
    }
  }, [teamsError, dispatch]);

  // Registered Events error
  useEffect(() => {
    if (registeredEventsError) {
      const errorMessage = typeof registeredEventsError === "string" ? registeredEventsError : registeredEventsError.message || "Something went wrong (registered events)";
      message.error(errorMessage);
      dispatch(clearError());
    }
  }, [registeredEventsError, dispatch]);

  // User error
  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      message.error(errorMessage);
      dispatch(clearError());
    }
  }, [userError, dispatch]);

  useEffect(() => {
    dispatch(getUserSocieties(user?._id));
  }, [dispatch, user?._id]);

  useEffect(() => {
    if (user) {
      dispatch(getuserRegisteredEvent(user._id));
      dispatch(GetUserTasks(user._id));
      dispatch(getUserConnectedTeams(user._id));
      dispatch(getUserTasksPerSociety());
      dispatch(getEventsAttendedPerSociety());
    }
  }, [dispatch, user]);

  // Update task counts whenever `userTasks` changes
  useEffect(() => {
    if (userTasks) {
      const completed = userTasks.filter(
        (task) => task.status === "completed"
      ).length;
      const pending = userTasks.filter(
        (task) => task.status === "pending" || task.status === "in progress"
      ).length;

      setTasksCompleted(completed);
      setPendingTasks(pending);
    } else {
      setTasksCompleted(0);
      setPendingTasks(0);
    }
  }, [userTasks]);

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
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

 const handleSocietyClick = (societyId, userRole) => {
  if (!societyId) return;
  
  localStorage.setItem("selectedSocietyId", societyId);

  switch ((userRole || '').toLowerCase()) {
    case 'member':
      navigate(`/profile`);
      break;
    case 'lead':
      navigate(`/lead/profile`);
      break;
    case 'admin':
      navigate(`/president/profile`);
      break;
    default:
      console.warn('Unknown role:', userRole);
  }
};

  const handleTeamClick = (teamId) => {
    if (teamId) {
      navigate(`/team/${teamId}`)
    }
  }

  const TopComponent = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox title="Total Societies Joined" desc={societiesJoined} />
      <StatBox title="Total Tasks Completed" desc={tasksCompleted} />
      <StatBox title="Pending Tasks" desc={pendingTasks} />
      <StatBox title="Upcoming Events" desc={upcomingEvents} />
    </div>
  );

  // Redesigned horizontal card style for societies
  const SocietiesList = () => (
    <div className="bg-white rounded-xl shadow p-4 mb-4">
      <h3 className="text-lg font-bold mb-3 text-blue-700 flex items-center gap-2">
        <span className="material-icons text-blue-500">groups</span> Societies
        Joined
      </h3>
      <div className="flex flex-col gap-3">
        {societies && societies.length > 0 ? (
          societies.map(
            (societyItem, idx) =>
              societyItem.societyId && (
                <div
                  key={societyItem.societyId?._id || idx}
                  className="flex items-center gap-4 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border border-blue-200 rounded-lg px-4 py-3 shadow-sm cursor-pointer transition-all duration-200 group"
                  onClick={() => handleSocietyClick(societyItem.societyId?._id,societyItem.role)}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center text-2xl font-bold text-blue-700">
                    <span className="material-icons">apartment</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-blue-800 text-base truncate">
                      {societyItem.societyId.Societyname}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {societyItem.societyId.description}
                    </div>
                  </div>
                  <span className="text-xs text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition">
                    View &rarr;
                  </span>
                </div>
              )
          )
        ) : (
          <div className="text-gray-400 italic">No societies joined yet.</div>
        )}
      </div>
    </div>
  );

  // Redesigned horizontal card style for teams
  const TeamsList = () => (
    <div className="bg-white rounded-xl shadow p-4 mb-4">
      <h3 className="text-lg font-bold mb-3 text-green-700 flex items-center gap-2">
        <span className="material-icons text-green-500">groups_2</span> Teams
        Joined
      </h3>
      <div className="flex flex-col gap-3">
        {userTeams && userTeams.length > 0 ? (
          userTeams.map((team, idx) => (
            <div
              key={team._id || idx}
              className="flex items-center gap-4 bg-gradient-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 border border-green-200 rounded-lg px-4 py-3 shadow-sm cursor-pointer transition-all duration-200 group"
              onClick={() => handleTeamClick(team._id)}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-200 flex items-center justify-center text-2xl font-bold text-green-700">
                <span className="material-icons">group_work</span>
              </div>
              <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:gap-4">
                <div className="font-semibold text-green-800 text-base truncate">
                  {team.name || team.teamName || "Team"}
                </div>
                {team.societyId && (
                  <span className="ml-0 sm:ml-4 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium truncate">
                    {team.societyId.Societyname ||
                      team.societyId.name ||
                      "Society"}
                  </span>
                )}
              </div>
              <span className="text-xs text-green-600 font-medium opacity-0 group-hover:opacity-100 transition">
                View &rarr;
              </span>
            </div>
          ))
        ) : (
          <div className="text-gray-400 italic">No teams joined yet.</div>
        )}
      </div>
    </div>
  );

  // Only the chart for MiddleComponent now
  const MiddleComponent = () => (
    <div className="bg-white rounded-lg shadow-md p-6 h-96">
      <h2 className="text-lg font-semibold mb-4">
        Total Tasks Completed per Month
      </h2>
      <ChartComponent
        id="lineChart"
        type="line"
        labels={chartData.map((data) => data.name)}
        data={chartData.map((data) => data.count)}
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
          labels={tasks?.map((society) => society.societyName)}
          data={tasks?.map((society) => society.completedTasks)}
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
          labels={eventsperSociety?.map((society) => society.name)}
          data={eventsperSociety?.map((society) => society.count)}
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
           <ReusableSidebar
  items={UserSidebarItems}
  profilePath="/Profile"
  settingsPath="/settings"
/>
          </div>

          <div className="flex-1 p-4 lg:p-6 space-y-6 min-h-screen">
            <DashboardWrapper
              TopComponent={() => (
                <>
                  {TopComponent()}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {SocietiesList()}
                    {TeamsList()}
                  </div>
                </>
              )}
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
