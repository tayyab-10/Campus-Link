import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./Components/User/Login";
import "./App.css";
import Signup from "./Components/User/Signup";
import Tump from "./Components/Layout/temp";
import Updates from "./Components/Layout/Updates";
import Roadmap from "./Components/Layout/Roadmap";
import Features from "./Components/Layout/Features";
import Blog from "./Components/Layout/Blog";
import HelpCenter from "./Components/Layout/HelpCenter";
import Tutorials from "./Components/Layout/Tutorials";
import Community from "./Components/Layout/Community";
import About from "./Components/Layout/About";
import Careers from "./Components/Layout/Careers";
import GeneralApplication from "./Components/Layout/GeneralApplication";
import Privacy from "./Components/Layout/Privacy";
import Terms from "./Components/Layout/Terms";
import ForgotPassword from "./Components/User/ForgotPassword";
import ResetPassword from "./Components/User/ResetPassword";
import UserProfile from "./Components/User/UserProfile";
import ProtectedRoute from "./Components/Route/ProtectedRoute";
import UserDashboard from "./Components/User/UserDashboard";
import InductionForm from "./Components/Societies/InductionForm";
import AdminProfile from "./Components/Admin/Presdient/Proflle";
import AdminDashboard from "./Components/Admin/Presdient/Dashboard";
import UserSettings from "./Components/User/UserSettings";
import SocietyMembers from "./Components/Admin/Presdient/createLeads";
import CreateEvent from "./Components/Admin/Presdient/CreateEvent";
import LeadProfile from "./Components/Admin/Leads/Profile";
import ApproveRequest from "./Components/Admin/Leads/approveReq";
import LandingPage from "./Components/Layout/Home";
import LeadDashboard from "./Components/Admin/Leads/LeadDashboard";
import CreateTeam from "./Components/Admin/Presdient/createTeams";
import TeamMemberTasks from "./Components/Admin/Leads/AssignTask";
import AdminSettings from "./Components/Admin/Presdient/Settings";
import Chatroom from "./Components/Chat/Chat";
import ChatbotWidget from "./Components/Chatbot/chatbotWidget";
import CreatorProfile from "./Components/Admin/Creator/Profile";
import SecurityLogs from "./Components/Admin/Creator/securityLogs";
import SocietySelector from "./Components/Layout/SocietySelector";
import InterviewCalendar from "./Components/Admin/Leads/interviewCalendar";
import Profile from "./Components/Layout/Profile";
import SocietyDetail from "./Components/Societies/SocietyDetail";
import CardDetails from "./Components/Layout/CardDetails";
import EventDetails from "./Components/Events/EventDetails";
import TeamPage from "./Components/Team/TeamPage";
import PostDetail from "./Components/Societies/PostDetail";
import Pricing from "./Components/Layout/Pricing";
import FormComponent from "./Components/Societies/FormComponent";
import ResponseSuccess from "./Components/Layout/ResponseSuccess";
import TeamPerformance from "./Components/Admin/Leads/teamPerformance";
import InviteConfirm from "./Components/Layout/inviteConfirm";
import MemberManagement from "./Components/Societies/SocietyManagement";

function App() {


  return (
    <Router>
      <ChatbotWidget/>
      <Routes>
        {/* Public routes */}
        <Route path='/' element={<Tump/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/forgotpassword' element={<ForgotPassword />} />
        <Route path='/password/reset/:token' element={<ResetPassword />} />

        {/* Unified user routes */}
        <Route element={<ProtectedRoute />}>
          <Route path='/Profile' element={<UserProfile/>}/>
          <Route path='/dashboard' element={<UserDashboard/>} />
          <Route path='/settings' element={<UserSettings/>}/>
          <Route path='/societies' element={<LandingPage/>}/>
          <Route path='/society/:id' element={<SocietyDetail/>}/>
          <Route path='/card-details' element={<CardDetails/>} />
          <Route path='/chat' element={<Chatroom/>} />
          <Route path='/chat/:channelId' element={<Chatroom/>} />
          <Route path='/profile-details' element={<Profile/>}/>
        </Route>

        {/* Admin routes */}
        <Route element={<ProtectedRoute />}>
          <Route path='/president/dashboard' element={<AdminDashboard/>}/>
          <Route path='/vice-president/dashboard' element={<AdminDashboard/>}/>
          <Route path='/president/profile' element={<AdminProfile/>}/>
          <Route path='/vice-president/profile' element={<AdminProfile/>}/>
          <Route path='/leads' element={<SocietyMembers/>}/>
          <Route path='/vice-president/induction-form' element={<InductionForm/>} />
          <Route path='/induction-form' element={<InductionForm/>} />
          <Route path='/vice-president/events' element={<CreateEvent/>}/>
          <Route path='/teams' element={<CreateTeam/>}/>
          <Route path='/addMember' element={<MemberManagement/>}/>
          <Route path='/president/settings' element={<AdminSettings/>}/>
          <Route path='/vice-president/settings' element={<AdminSettings/>}/>
          <Route path='/president/induction-responses' element={<ApproveRequest/>}/>
          {/* Temp routes */}
          <Route path='/vice-president/induction-responses' element={<ApproveRequest/>}/> 
          <Route path='/president/assign-task' element={<TeamMemberTasks/>}/>
          <Route path='/vice-president/assign-task' element={<TeamMemberTasks/>}/>
          <Route path='/lead/assign-task' element={<TeamMemberTasks/>}/>
        </Route>

        {/* Lead routes */}
        <Route element={<ProtectedRoute />}>
          <Route path='/lead/dashboard' element={<LeadDashboard/>}/>
          <Route path='/lead/profile' element={<LeadProfile/>}/>
           <Route path='/lead/performance' element={<TeamPerformance/>}/>
          <Route path='/lead/induction-responses' element={<ApproveRequest/>}/>
          <Route path='/lead/interview-calendar' element={<InterviewCalendar/>}/>
          <Route path='/lead/settings' element={<UserSettings/>}/>
        </Route>
    {/* complete 15 8 */}
        {/* Creator routes */}
        <Route element={<ProtectedRoute />}>
          <Route path='/creator/profile' element={<CreatorProfile/>}/>
          <Route path='/SecurityLogs' element={<SecurityLogs/>}/>
        </Route>

  {/* Event, team, and post detail routes */}
  <Route path='/event/:eventId' element={<EventDetails/>}/>
  <Route path='/team/:teamId' element={<TeamPage/>}/>
  <Route path='/post/:postId' element={<PostDetail />} />

        {/* Miscellaneous and static pages */}
        <Route path='/select-society' element={<SocietySelector/>}/>
        <Route path='/card-details' element={<CardDetails/>}/>
        <Route path='/accept-invite/:societyId/:userId/:teamId' element={<InviteConfirm/>}/>
        <Route path='/accept-interview/:societyId/:userId' element={<InviteConfirm/>}/>
        <Route path='/accept-invite/:societyId/:userId/:teamId' element={<InviteConfirm/>}/>

        <Route element={<ProtectedRoute />}>
        <Route path='/:formId' element={<FormComponent />} />
        <Route path='/:formId/success' element={<ResponseSuccess />} />
        </Route>

        {/* Footer/static pages */}
        <Route path="/updates" element={<Updates />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/features" element={<Features />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/community" element={<Community />} />
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/general-application" element={<GeneralApplication />} />
      </Routes>
    </Router>
  );
}

export default App;
