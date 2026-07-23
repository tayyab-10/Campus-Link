import { Suspense, lazy } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./Components/Route/ProtectedRoute";
import Loader from "./Components/Loader/Loader";

// Eager: first paint / auth entry
import Login from "./Components/User/Login";
import Signup from "./Components/User/Signup";
import Tump from "./Components/Layout/temp";

// Lazy: everything else — splits the huge initial bundle
const ForgotPassword = lazy(() => import("./Components/User/ForgotPassword"));
const ResetPassword = lazy(() => import("./Components/User/ResetPassword"));
const UserProfile = lazy(() => import("./Components/User/UserProfile"));
const UserDashboard = lazy(() => import("./Components/User/UserDashboard"));
const InductionForm = lazy(() => import("./Components/Societies/InductionForm"));
const AdminProfile = lazy(() => import("./Components/Admin/Presdient/Proflle"));
const AdminDashboard = lazy(() => import("./Components/Admin/Presdient/Dashboard"));
const UserSettings = lazy(() => import("./Components/User/UserSettings"));
const SocietyMembers = lazy(() => import("./Components/Admin/Presdient/createLeads"));
const CreateEvent = lazy(() => import("./Components/Admin/Presdient/CreateEvent"));
const LeadProfile = lazy(() => import("./Components/Admin/Leads/Profile"));
const ApproveRequest = lazy(() => import("./Components/Admin/Leads/approveReq"));
const LandingPage = lazy(() => import("./Components/Layout/Home"));
const LeadDashboard = lazy(() => import("./Components/Admin/Leads/LeadDashboard"));
const CreateTeam = lazy(() => import("./Components/Admin/Presdient/createTeams"));
const TeamMemberTasks = lazy(() => import("./Components/Admin/Leads/AssignTask"));
const AdminSettings = lazy(() => import("./Components/Admin/Presdient/Settings"));
const Chatroom = lazy(() => import("./Components/Chat/Chat"));
const ChatbotWidget = lazy(() => import("./Components/Chatbot/chatbotWidget"));
const CreatorProfile = lazy(() => import("./Components/Admin/Creator/Profile"));
const SecurityLogs = lazy(() => import("./Components/Admin/Creator/securityLogs"));
const SocietySelector = lazy(() => import("./Components/Layout/SocietySelector"));
const InterviewCalendar = lazy(() => import("./Components/Admin/Leads/interviewCalendar"));
const Profile = lazy(() => import("./Components/Layout/Profile"));
const SocietyDetail = lazy(() => import("./Components/Societies/SocietyDetail"));
const CardDetails = lazy(() => import("./Components/Layout/CardDetails"));
const EventDetails = lazy(() => import("./Components/Events/EventDetails"));
const TeamPage = lazy(() => import("./Components/Team/TeamPage"));
const PostDetail = lazy(() => import("./Components/Societies/PostDetail"));
const Pricing = lazy(() => import("./Components/Layout/Pricing"));
const FormComponent = lazy(() => import("./Components/Societies/FormComponent"));
const ResponseSuccess = lazy(() => import("./Components/Layout/ResponseSuccess"));
const TeamPerformance = lazy(() => import("./Components/Admin/Leads/teamPerformance"));
const InviteConfirm = lazy(() => import("./Components/Layout/inviteConfirm"));
const MemberManagement = lazy(() => import("./Components/Societies/SocietyManagement"));
const Updates = lazy(() => import("./Components/Layout/Updates"));
const Roadmap = lazy(() => import("./Components/Layout/Roadmap"));
const Features = lazy(() => import("./Components/Layout/Features"));
const Blog = lazy(() => import("./Components/Layout/Blog"));
const HelpCenter = lazy(() => import("./Components/Layout/HelpCenter"));
const Tutorials = lazy(() => import("./Components/Layout/Tutorials"));
const Community = lazy(() => import("./Components/Layout/Community"));
const About = lazy(() => import("./Components/Layout/About"));
const Careers = lazy(() => import("./Components/Layout/Careers"));
const GeneralApplication = lazy(() => import("./Components/Layout/GeneralApplication"));
const Privacy = lazy(() => import("./Components/Layout/Privacy"));
const Terms = lazy(() => import("./Components/Layout/Terms"));

function App() {
  return (
    <Router>
      <Suspense fallback={<Loader />}>
        <ChatbotWidget />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Tump />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/password/reset/:token" element={<ResetPassword />} />

          {/* Unified user routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/Profile" element={<UserProfile />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/settings" element={<UserSettings />} />
            <Route path="/societies" element={<LandingPage />} />
            <Route path="/society/:id" element={<SocietyDetail />} />
            <Route path="/card-details" element={<CardDetails />} />
            <Route path="/chat" element={<Chatroom />} />
            <Route path="/chat/:channelId" element={<Chatroom />} />
            <Route path="/profile-details" element={<Profile />} />
          </Route>

          {/* Admin routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/president/dashboard" element={<AdminDashboard />} />
            <Route path="/vice-president/dashboard" element={<AdminDashboard />} />
            <Route path="/president/profile" element={<AdminProfile />} />
            <Route path="/vice-president/profile" element={<AdminProfile />} />
            <Route path="/leads" element={<SocietyMembers />} />
            <Route path="/vice-president/induction-form" element={<InductionForm />} />
            <Route path="/induction-form" element={<InductionForm />} />
            <Route path="/vice-president/events" element={<CreateEvent />} />
            <Route path="/teams" element={<CreateTeam />} />
            <Route path="/addMember" element={<MemberManagement />} />
            <Route path="/president/settings" element={<AdminSettings />} />
            <Route path="/vice-president/settings" element={<AdminSettings />} />
            <Route path="/president/induction-responses" element={<ApproveRequest />} />
            <Route path="/vice-president/induction-responses" element={<ApproveRequest />} />
            <Route path="/president/assign-task" element={<TeamMemberTasks />} />
            <Route path="/vice-president/assign-task" element={<TeamMemberTasks />} />
            <Route path="/lead/assign-task" element={<TeamMemberTasks />} />
          </Route>

          {/* Lead routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/lead/dashboard" element={<LeadDashboard />} />
            <Route path="/lead/profile" element={<LeadProfile />} />
            <Route path="/lead/performance" element={<TeamPerformance />} />
            <Route path="/lead/induction-responses" element={<ApproveRequest />} />
            <Route path="/lead/interview-calendar" element={<InterviewCalendar />} />
            <Route path="/lead/settings" element={<UserSettings />} />
          </Route>

          {/* Creator routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/creator/profile" element={<CreatorProfile />} />
            <Route path="/SecurityLogs" element={<SecurityLogs />} />
          </Route>

          <Route path="/event/:eventId" element={<EventDetails />} />
          <Route path="/team/:teamId" element={<TeamPage />} />
          <Route path="/post/:postId" element={<PostDetail />} />

          <Route path="/select-society" element={<SocietySelector />} />
          <Route path="/accept-invite/:societyId/:userId/:teamId" element={<InviteConfirm />} />
          <Route path="/accept-interview/:societyId/:userId" element={<InviteConfirm />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/:formId" element={<FormComponent />} />
            <Route path="/:formId/success" element={<ResponseSuccess />} />
          </Route>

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
      </Suspense>
    </Router>
  );
}

export default App;
