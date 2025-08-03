import { useEffect } from 'react';
import Sidebar from './Sidebar';
import { useDispatch, useSelector } from 'react-redux';


import Loader from '../../Loader/Loader';
import ChartComponent from '../../ChartComponent/ChartComponent';
import DashboardWrapper from '../../ReusableDashboard/ReusableDashboard';
import StatBox from '../../StatBox/StatBox';
import { getSelectedSociety } from '../../../Utils/societyStorage';
import { getCompletedTasksPerMonth, getTasksCompletedPerMember, getTasksPendingPerMember } from '../../../Actions/TaskActions';
import { getTotalTeamMembers } from '../../../Actions/TeamActions';

const LeadDashboard = () => {
  const dispatch=useDispatch()

  const { events,loading} = useSelector((state) => state.getuserEvents);
  const {tasksCompletedPerMonth}=useSelector((state)=>state.TaskCompletedPerMonth)
  const {tasksByMember,pendingtasks}=useSelector((state)=>state.TasksCompletedPerMember)
    const {teams}=useSelector((state)=>state.CreateTeams)
  const upcomingEvents = events ? events.length : 0;
  const pendingtask = pendingtasks ? pendingtasks.length : 0;
  const totalteams = teams ? teams.reduce((acc, team) => acc + team.totalMembers, 0) : 0;
  

  const SocietyId = getSelectedSociety();
     
  useEffect(() => {
     if (SocietyId) {
       dispatch(getTotalTeamMembers());
       dispatch(getTasksPendingPerMember(SocietyId))
       dispatch(getTasksCompletedPerMember(SocietyId))
       dispatch(getCompletedTasksPerMonth(SocietyId))
     }
  }, [SocietyId, dispatch]);

  const TopComponent = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox title="Total Team Members" desc={totalteams}/>
      <StatBox title="Pending Tasks" desc={pendingtask} />
      <StatBox title="Completed Tasks" desc={tasksByMember?.length} />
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
