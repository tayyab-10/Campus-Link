import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./Components/User/Login";
import "./App.css"
import Signup from "./Components/User/Signup";
import Home from "./Components/Layout/Home";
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
import Chat from "./Components/Chat/Chat";
function App() {
  return (

    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/forgotpassword' element={<ForgotPassword />} />
        <Route path='/password/reset/:token' element={<ResetPassword />} />
        <Route element={<ProtectedRoute />}>
        <Route path='/user/Profile' element={<UserProfile/>}/>
        <Route path='/user/chats' element={<Chat/>}/>
        </Route>
        <Route path='/user/dashboard' element={<UserDashboard/>} />
        <Route path='/user/settings' element={<UserSettings/>}/>
        <Route path='/createSociety' element={<SocietyForm/>} />
        <Route path='/Inductionform' element={<InductionForm/>} />
        <Route path="/forms/:formId" element={<FormComponent />} />
        <Route path="/forms/:formId/success" element={<ResponseSuccess />} />

        <Route element={<ProtectedRoute />}>
        <Route path='/admin/Profile' element={<AdminProfile/>}/>
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route path='/admin/Dashboard' element={<AdminDashboard/>}/>
        </Route>

      </Routes>
    </Router>

  );
}

export default App;
