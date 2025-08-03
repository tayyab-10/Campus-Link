import React, { useEffect,useState} from 'react';
import Chart from 'chart.js/auto';
import Sidebar from './Sidebar';
import { useDispatch, useSelector } from 'react-redux';
import DashboardWrapper from '../../ReusableDashboard/ReusableDashboard';
import ChartComponent from '../../ChartComponent/ChartComponent';
import StatBox from '../../StatBox/StatBox';
import Loader from '../../Loader/Loader';
import { getSocietyMembers } from '../../../Actions/societyactions';
import { message } from 'antd';
import { getSelectedSociety } from '../../../Utils/societyStorage';
import { fetchFormBySocietyId } from '../../../Actions/formActions';
import { GetSingleSocietyResponses } from '../../../Actions/FormResponse';
import { getCompletedTasksByTeam, getCompletedTasksPerMonth } from '../../../Actions/TaskActions';
import { getEventsPerYear } from '../../../Actions/EventAction';

const AdminDashboard = () => {
   const dispatch=useDispatch()
   const [filteredForms, setFilteredForms] = useState([]);
  const { events,loading} = useSelector((state) => state.getuserEvents);
  const {members,filteredMembers: Leads } = useSelector(
    (state) => state.GetSocietyMembers
  );
  const {societies } = useSelector((state) => state.GetSocieties);
  const { error, forms } = useSelector((state) => state.GetSingleSocietyUserResponses);
  const {eventsbyyear}=useSelector((state)=>state.SocietyEvents)
  const {groupedTasks}=useSelector((state)=>state.GetTeamTasks)
  const {tasksCompletedPerMonth}=useSelector((state)=>state.TaskCompletedPerMonth)

  const {form}=useSelector((state)=>state.GetForm)
  const now = new Date();

  const upcomingEvents = events?.filter(event => {
    const eventDate = new Date(event.dateOfEvent || event.date);
    return eventDate >= now; 
  }).length;

  const SocietyId = getSelectedSociety();
  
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
    }, [societies, dispatch]);
  
    useEffect(() => {  
      const pendingForms = forms?.filter((form) => form.status === "pending");
      setFilteredForms(pendingForms || []);
  }, [forms]);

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

  const TopComponent = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox title="Total Members" desc={members.length} />
      <StatBox title="Total No of Leads" desc={Leads.length} />
      <StatBox title="Pending Approval Requests" desc={filteredForms.length} />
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
