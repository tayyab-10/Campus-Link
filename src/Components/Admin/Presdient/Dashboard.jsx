import React, { useEffect,useState} from 'react';

import { useDispatch, useSelector } from 'react-redux';
import DashboardWrapper from '../../ReusableDashboard/ReusableDashboard';
import ChartComponent from '../../ChartComponent/ChartComponent';
import StatBox from '../../StatBox/StatBox';
import Loader from '../../Loader/Loader';
import { getSocietyMembers, getUserSocieties } from '../../../Actions/societyactions';
import { message } from 'antd';
import { getSelectedSociety } from '../../../Utils/societyStorage';
import { fetchFormBySocietyId } from '../../../Actions/formActions';
import { GetSingleSocietyResponses } from '../../../Actions/FormResponse';
import { getCompletedTasksByTeam, getCompletedTasksPerMonth } from '../../../Actions/TaskActions';
import { getAllSocietyEvents, getEventsPerYear } from '../../../Actions/EventAction';
import { GetAllSocietyTeams, getUserConnectedTeams } from '../../../Actions/TeamActions';
import { useNavigate } from 'react-router-dom';
import ReusableSidebar from '../../Reuseable Components/ReusableSidebar';
import { HomeRounded, Dashboard, Groups, MessageOutlined, Settings } from "@mui/icons-material";

const AdminDashboard = () => {
   const dispatch=useDispatch()
   const navigate = useNavigate();
   const [filteredForms, setFilteredForms] = useState([]);
  const { events,loading, error: userEventsError } = useSelector((state) => state.getuserEvents);
  const {members,filteredMembers: Leads, error: societyMembersError } = useSelector(
    (state) => state.GetSocietyMembers
  );
  const { user, error: userError } = useSelector((state) => state.User);
  const {societies, error: societiesError } = useSelector((state) => state.GetSocieties);
  const { error: singleSocietyUserResponsesError, forms } = useSelector((state) => state.GetSingleSocietyUserResponses);
  const {eventsbyyear, error: societyEventsError}=useSelector((state)=>state.SocietyEvents)
  const {groupedTasks, error: teamTasksError}=useSelector((state)=>state.GetTeamTasks)
  const {tasksCompletedPerMonth, error: tasksCompletedPerMonthError}=useSelector((state)=>state.TaskCompletedPerMonth)
  const { teams: userTeams, totalteams, error: createTeamsError } = useSelector((state) => state.CreateTeams);

  const {form, error: getFormError}=useSelector((state)=>state.GetForm)
  // Robust error handling for all relevant slices
  useEffect(() => {
    if (userEventsError) {
      message.error(userEventsError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [userEventsError, dispatch]);

  useEffect(() => {
    if (societyMembersError) {
      message.error(societyMembersError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [societyMembersError, dispatch]);

  useEffect(() => {
    if (userError) {
      message.error(userError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [userError, dispatch]);

  useEffect(() => {
    if (societiesError) {
      message.error(societiesError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [societiesError, dispatch]);

  useEffect(() => {
    if (singleSocietyUserResponsesError) {
      message.error(singleSocietyUserResponsesError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [singleSocietyUserResponsesError, dispatch]);

  useEffect(() => {
    if (societyEventsError) {
      message.error(societyEventsError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [societyEventsError, dispatch]);

  useEffect(() => {
    if (teamTasksError) {
      message.error(teamTasksError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [teamTasksError, dispatch]);

  useEffect(() => {
    if (tasksCompletedPerMonthError) {
      message.error(tasksCompletedPerMonthError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [tasksCompletedPerMonthError, dispatch]);

  useEffect(() => {
    if (createTeamsError) {
      message.error(createTeamsError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [createTeamsError, dispatch]);

  useEffect(() => {
    if (getFormError) {
      message.error(getFormError);
      dispatch({ type: 'CLEAR_ERRORS' });
    }
  }, [getFormError, dispatch]);
  const now = new Date();

  const upcomingEvents = events?.filter(event => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate >= now; 
  }).length;

  const SocietyId = getSelectedSociety();


   useEffect(() => {
      if (user?._id) {
        dispatch(getUserConnectedTeams(user._id));
        dispatch(getUserSocieties(user._id));
        dispatch(GetAllSocietyTeams(SocietyId))
        dispatch(getAllSocietyEvents(SocietyId));
      }
    }, [user?._id, dispatch,SocietyId]);
  
    useEffect(() => {
      if (SocietyId) {
        dispatch(fetchFormBySocietyId(SocietyId));
        dispatch(getCompletedTasksByTeam(SocietyId))
        dispatch(getEventsPerYear(SocietyId))
        dispatch(getCompletedTasksPerMonth(SocietyId))
      }
    }, [SocietyId, dispatch]);
  
    useEffect(() => {
      if (form?._id ) {
        dispatch(GetSingleSocietyResponses(form?._id));
      }
    }, [form?._id, dispatch]);
  
    useEffect(() => {  
      const pendingForms = forms?.filter((form) => form.status === "pending");
      setFilteredForms(pendingForms || []);
  }, [forms]);

  useEffect(() => {
      if (SocietyId) {
        dispatch(getSocietyMembers(SocietyId));
        dispatch(getSocietyMembers(SocietyId,"lead"));
      } else {
        message.warning("Society ID is not available.");
      }
    
  }, [dispatch, societies]);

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
      <StatBox title="Total Teams" desc={totalteams?.length} />
      <StatBox title="Total No of Leads" desc={Leads.length} />
      <StatBox title="Pending Approval Requests" desc={filteredForms.length} />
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
          Tasks Completed per Teams
        </h2>
        <ChartComponent
          id="barChart"
          type="bar"
          labels={groupedTasks?.map((society) => society.name)}
          data={groupedTasks?.map((society) => society.count)}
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
          labels={eventsbyyear?.map((society) => society.year)}
          data={eventsbyyear?.map((society) => society.count)}
          label="Events Attended"
          backgroundColors={["#3b82f6", "#34d399", "#fbbf24"]}
        />
      </div>
    </div>
  )
    const mySocietyMember = members?.find(soc => soc.userId?._id === user?._id);
    const myRole = mySocietyMember?.role?.toLowerCase() || user?.role?.toLowerCase();
    const rolePrefix = myRole === "vice-president" ? "/vice-president" : "/president";
  
    const sidebarItems = [
      { label: "My Profile", icon: <HomeRounded className="text-blue-500 mb-2" />, to: `${rolePrefix}/profile` },
      { label: "Dashboard", icon: <Dashboard className="mb-2" />, to: `${rolePrefix}/dashboard` },
      { label: "Societies", icon: <Groups className="mb-2" />, to: "/societies" },
      { label: "Chats", icon: <MessageOutlined className="mb-2" />, to: "/chat" },
      { label: "Settings", icon: <Settings className="mb-2" />, to: `${rolePrefix}/settings` }
    ];

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col lg:flex-row bg-gray-100 min-h-screen">
          <div className="lg:w-1/4">
            <ReusableSidebar
               items={sidebarItems}
               profilePath={`${rolePrefix}/profile`}
               settingsPath={`${rolePrefix}/settings`}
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

export default AdminDashboard;
