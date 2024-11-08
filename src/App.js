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
        </Route>
        <Route path='/user/dashboard' element={<UserDashboard/>} />
        <Route path='/createSociety' element={<SocietyForm/>} />
        <Route path='/Inductionform' element={<InductionForm/>} />
        <Route path="/forms/:formId" element={<FormComponent />} />
        <Route path="/forms/:formId/success" element={<ResponseSuccess />} />

      </Routes>
    </Router>

  );
}

export default App;
