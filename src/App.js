import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./Components/User/Login";
import "./App.css"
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
import SocietyDetailPage from "./Components/Layout/SocietyDetailpage";
import CardDetails from "./Components/Layout/CardDetails";
import EventDetails from "./Components/Events/EventDetails";
import TeamPage from "./Components/Team/TeamPage";
import Pricing from "./Components/Layout/Pricing";
function App() {

  return (

    <Router>
        <ChatbotWidget/>
       <Routes>
        <Route path='/' element={<Tump/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/forgotpassword' element={<ForgotPassword />} />
        <Route path='/password/reset/:token' element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/:name/:role/Profile" element={<UserProfile/>}/>
          <Route path='/:name/:role/dashboard' element={<UserDashboard/>} />
          <Route path='/:name/:role/chats' element={<Chatroom/>} />
          <Route path='/:name/:role/chats/:channelId' element={<Chatroom/>} />
          <Route path='/card-details' element={<CardDetails/>} />
          <Route path='/:name/:role/Settings' element={<UserSettings/>}/>
          <Route path='/:name/:role/Societies' element={<LandingPage/>}/>
          <Route path='/society/:societyid' element={<SocietyDetailPage/>}/>
          <Route path='/:name/:role/AdminProfile' element={<AdminProfile/>}/>
          <Route path='/:name/select-Society' element={<SocietySelector/>}/>
          <Route path='/:name/:role/AdminProfile/createLeads' element={<SocietyMembers/>}/>
          <Route path='/:name/:role/AdminProfile/createInductionForm' element={<InductionForm/>} />
          <Route path='/:name/:role/AdminProfile/createEvent' element={<CreateEvent/>}/>
          <Route path='/:name/:role/AdminProfile/createTeams' element={<CreateTeam/>}/>
          <Route path='/:name/:role/Admindashboard' element={<AdminDashboard/>}/>
          <Route path='/:name/:role/AdminSettings' element={<AdminSettings/>}/>
          <Route path='/:name/:role/MyProfile' element={<LeadProfile/>}/>
          <Route path="/:name/:role/LeadDashboard" element={<LeadDashboard />} />
          <Route path="/:name/:role/MyProfile/assignTask" element={<TeamMemberTasks />} />
          <Route path="/:name/:role/MyProfile/InductionReponses/assignTask" element={<TeamMemberTasks />} />
          <Route path='/:name/:role/MyProfile/InductionReponses' element={<ApproveRequest/>}/>
          <Route path='/:name/:role/MyProfile/interviewCalender' element={<InterviewCalendar/>}/>
          <Route path='/:name/:role/AdminProfile/InductionReponses' element={<ApproveRequest/>}/>
          <Route path='/:name/:role/CreatorProfile' element={<CreatorProfile/>}/>
          <Route path='/:name/:role/CreatorProfile/SecurityLogs' element={<SecurityLogs/>}/>
          <Route path='/:name/:role/MyProfile/assignTask/InductionReponses' element={<ApproveRequest/>}/>
          <Route path='/:name/:role/ProfileDetails' element={<Profile/>}/>
          <Route path='/:eventId' element={<EventDetails/>}/>
          <Route path = "/team/:teamId" element={<TeamPage/>}/>
        </Route>

        {/* Footer pages */}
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
