import { useEffect } from 'react';
import Sidebar from './Sidebar';
import { useDispatch, useSelector } from 'react-redux';


import Loader from '../../Loader/Loader';
import ChartComponent from '../../ChartComponent/ChartComponent';
import DashboardWrapper from '../../ReusableDashboard/ReusableDashboard';
import StatBox from '../../StatBox/StatBox';
import { getSelectedSociety } from '../../../Utils/societyStorage';
import { getCompletedTasksPerMonth, getTasksCompletedPerMember, getTasksPendingPerMember } from '../../../Actions/TaskActions';
import { GetMembersOfTeam, getTotalTeamMembers, getUserConnectedTeams } from '../../../Actions/TeamActions';
import { use } from 'react';
import { getUserSocieties } from '../../../Actions/societyactions';
import { useNavigate } from 'react-router-dom';
import ReusableSidebar from '../../Reuseable Components/ReusableSidebar';
import { leadSidebarItems } from '../../../Constants/UserConstants';
import { getAllSocietyEvents } from '../../../Actions/EventAction';

const LeadDashboard = () => {
  const dispatch=useDispatch()

  const { events, loading, error: eventsError } = useSelector((state) => state.getuserEvents);
  const { tasksCompletedPerMonth, error: completedTasksError } = useSelector((state) => state.TaskCompletedPerMonth);
  const { tasksByMember, pendingtasks, error: tasksByMemberError } = useSelector((state) => state.TasksCompletedPerMember);
  const { teams: userTeams, error: teamsError } = useSelector((state) => state.CreateTeams);
  const { user, error: userError } = useSelector((state) => state.User);
  const { societies, error: societiesError } = useSelector((state) => state.GetSocieties);
  const { members, error: teamMembersError } = useSelector((state) => state.getTeamMembers);
  // Error handling for all error slices
  useEffect(() => {
    if (eventsError) {
      const errorMessage = typeof eventsError === "string" ? eventsError : eventsError.message || "Something went wrong (events)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
      // dispatch({ type: "CLEAR_ERRORS" });
    }
  }, [eventsError]);

  useEffect(() => {
    if (completedTasksError) {
      const errorMessage = typeof completedTasksError === "string" ? completedTasksError : completedTasksError.message || "Something went wrong (completed tasks)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [completedTasksError]);

  useEffect(() => {
    if (tasksByMemberError) {
      const errorMessage = typeof tasksByMemberError === "string" ? tasksByMemberError : tasksByMemberError.message || "Something went wrong (tasks by member)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [tasksByMemberError]);

  useEffect(() => {
    if (teamsError) {
      const errorMessage = typeof teamsError === "string" ? teamsError : teamsError.message || "Something went wrong (teams)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [teamsError]);

  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [userError]);

  useEffect(() => {
    if (societiesError) {
      const errorMessage = typeof societiesError === "string" ? societiesError : societiesError.message || "Something went wrong (societies)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [societiesError]);

  useEffect(() => {
    if (teamMembersError) {
      const errorMessage = typeof teamMembersError === "string" ? teamMembersError : teamMembersError.message || "Something went wrong (team members)";
      window.message?.error ? window.message.error(errorMessage) : alert(errorMessage);
    }
  }, [teamMembersError]);
  const upcomingEvents = events ? events.length : 0;
  const pendingtask = pendingtasks ? pendingtasks.length : 0;
 
  const SocietyId = getSelectedSociety();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?._id) {
      dispatch(getUserSocieties(user?._id));
      dispatch(getAllSocietyEvents(SocietyId))
      dispatch(GetMembersOfTeam(SocietyId))
    }
  }, [user?._id, dispatch]);

  useEffect(() => {
     if (SocietyId) {
       dispatch(getTotalTeamMembers());
       dispatch(getTasksPendingPerMember(SocietyId))
       dispatch(getTasksCompletedPerMember(SocietyId))
       dispatch(getCompletedTasksPerMonth(SocietyId))
       dispatch(getUserConnectedTeams(user._id));
     }
  }, [SocietyId, dispatch, user._id]);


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


  // Determine the user's role in the selected society
  let userSocietyRole = null;
  if (societies && SocietyId) {
    const found = societies.find(s => s.societyId && s.societyId?._id === SocietyId);
    userSocietyRole = found?.role
  }

  const TopComponent = () => {
    if (userSocietyRole === 'member') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatBox title="Total Societies Joined" desc={societies ? societies.length : 0}/>
          <StatBox title="Total Tasks Completed" desc={tasksByMember?.length} />
          <StatBox title="Pending Tasks" desc={pendingtask} />
          <StatBox title="Upcoming Events" desc={upcomingEvents} />
        </div>
      );
    } else if (userSocietyRole === 'lead') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatBox title="Societies Joined" desc={societies ? societies.length : 0}/>
          <StatBox title="Teams Joined" desc={userTeams ? userTeams.length : 0}/>
          <StatBox title="Total Team Members" desc={members ? members.length : 0}/>
          <StatBox title="Upcoming Events" desc={upcomingEvents} />
        </div>
      );
    } 
  };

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
              onClick={() => navigate(`/team/${team._id}`)}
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

  const MiddleComponent = () => (
    <div className="bg-white rounded-lg shadow-md p-6 h-96">
      <h2 className="text-lg font-semibold mb-4">
        Total Tasks Completed per Month
      </h2>
      <ChartComponent
          id="lineChart"
          type="line"
          labels={tasksCompletedPerMonth?.map((month) => `${month.month}/${month.year}`)}
          data={tasksCompletedPerMonth?.map((month) => month.count)}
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
          labels={tasksByMember?.map((member) => member.name)}
          data={tasksByMember?.map((member) => member.count)}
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
          labels={pendingtasks?.map((member) => member.userName)}
          data={pendingtasks?.map((member) => member.pendingTasksCount)}
          label="Pending Tasks"
          backgroundColors={["#3b82f6", "#34d399", "#fbbf24", "#f87171", "#a78bfa"]}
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
            <ReusableSidebar
                                  items={leadSidebarItems}
                                  profilePath="/lead/profile"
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
export default LeadDashboard;
