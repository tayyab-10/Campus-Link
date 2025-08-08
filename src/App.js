import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./Components/User/Login";
import "./App.css"
import Signup from "./Components/User/Signup";
import Tump from "./Components/Layout/temp";
import Updates from "./Components/Layout/Updates";
import Roadmap from "./Components/Layout/Roadmap";
import Blog from "./Components/Layout/Blog";
import HelpCenter from "./Components/Layout/HelpCenter";
import Tutorials from "./Components/Layout/Tutorials";
import Community from "./Components/Layout/Community";
import About from "./Components/Layout/About";
import Careers from "./Components/Layout/Careers";
import Privacy from "./Components/Layout/Privacy";
import Terms from "./Components/Layout/Terms";
import Cookies from "./Components/Layout/Cookies";
import ForgotPassword from "./Components/User/ForgotPassword";
import ResetPassword from "./Components/User/ResetPassword";
import UserProfile from "./Components/User/UserProfile";
import FormComponent from "./Components/Societies/FormComponent";
import ProtectedRoute from "./Components/Route/ProtectedRoute";
import UserDashboard from "./Components/User/UserDashboard";
import SocietyForm from "./Components/Societies/createSociety";
import InductionForm from "./Components/Societies/InductionForm";
import ResponseSuccess from "./Components/Layout/ResponseSuccess";
import AdminProfile from "./Components/Admin/Presdient/Proflle";
import AdminDashboard from "./Components/Admin/Presdient/Dashboard";
import UserSettings from "./Components/User/UserSettings";
import { Home } from "@material-ui/icons";
import LeadsComponent from "./Components/Admin/Presdient/LeadsProgress";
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
// import Profile from "./Components/Admin/Creator/Profile";
import CreatorProfile from "./Components/Admin/Creator/Profile";
import SecurityLogs from "./Components/Admin/Creator/securityLogs";
import SocietySelector from "./Components/Layout/SocietySelector";
import InviteConfirm from "./Components/Layout/inviteConfirm";
import InterviewCalendar from "./Components/Admin/Leads/interviewCalendar";
import Profile from "./Components/Layout/Profile";
import SocietyDetailPage from "./Components/Layout/SocietyDetailpage";
import CardDetails from "./Components/Layout/CardDetails";
import EventDetails from "./Components/Events/EventDetails";
import TeamPage from "./Components/Team/TeamPage";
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
        <Route element={<ProtectedRoute />}>
          <Route path="/:name/:role/Profile" element={<UserProfile/>}/>
          <Route path='/:name/:role/dashboard' element={<UserDashboard/>} />
          <Route path='/:name/:role/chats' element={<Chatroom/>} />
          <Route path='/:name/:role/chats/:channelId' element={<Chatroom/>} />
          <Route path='/card-details' element={<CardDetails/>} />
        </Route>

        <Route path='/:name/:role/Settings' element={<UserSettings/>}/>
        <Route path='/:name/:role/Societies' element={<LandingPage/>}/>
        <Route path='/' element={<SocietyForm/>} />

        <Route path='/leadsComponent' element={<LeadsComponent/>} />

        <Route path="/forms/:formId/:societyId" element={<FormComponent />} />
        <Route path="/forms/:formId/success" element={<ResponseSuccess />} />

        <Route element={<ProtectedRoute />}>
          <Route path='/society/:societyid' element={<SocietyDetailPage/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path='/:name/:role/AdminProfile' element={<AdminProfile/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path='/:name/select-Society' element={<SocietySelector/>}/>
        </Route>

        <Route path='/accept-invite/:societyId/:userId/:teamId' element={<InviteConfirm/>}/>

        <Route element={<ProtectedRoute />}>
          <Route path='/:name/:role/AdminProfile/createLeads' element={<SocietyMembers/>}/>
          <Route element={<ProtectedRoute />}></Route>
          <Route path='/:name/:role/AdminProfile/createInductionForm' element={<InductionForm/>} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path='/:name/:role/AdminProfile/createEvent' element={<CreateEvent/>}/>
        </Route>

        {/* Footer pages */}
        <Route path="/updates" element={<Updates />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/community" element={<Community />} />
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cookies" element={<Cookies />} />

        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/AdminProfile/createTeams' element={<CreateTeam/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/Admindashboard' element={<AdminDashboard/>}/>
        </Route>


        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/AdminSettings' element={<AdminSettings/>}/>
        </Route>

        {/* <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/Profile' element={<Profile/>}/>
        </Route> */}

        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/MyProfile' element={<LeadProfile/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/:name/:role/LeadDashboard" element={<LeadDashboard />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/:name/:role/MyProfile/assignTask" element={<TeamMemberTasks />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/:name/:role/MyProfile/InductionReponses/assignTask" element={<TeamMemberTasks />} />
        </Route>

        
        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/MyProfile/InductionReponses' element={<ApproveRequest/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/MyProfile/interviewCalender' element={<InterviewCalendar/>}/>
        </Route>

{/* Temp Routes */}
        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/AdminProfile/InductionReponses' element={<ApproveRequest/>}/>
        </Route>
{/* Temp Route */}

        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/CreatorProfile' element={<CreatorProfile/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/CreatorProfile/SecurityLogs' element={<SecurityLogs/>}/>
        </Route>


        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/MyProfile/assignTask/InductionReponses' element={<ApproveRequest/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route path='/:name/:role/ProfileDetails' element={<Profile/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route path='/:eventId' element={<EventDetails/>}/>
        <Route path = "/team/:teamId" element={<TeamPage/>}/>
        </Route>

      </Routes>
    </Router>

  );
}

export default App;
