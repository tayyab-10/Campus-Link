import { useDispatch, useSelector } from "react-redux";
import { loginInputs } from "../../Constants/Formconstants";
import ReusableForm from "../ReusableForm/ReusableForm";
import { Link, useNavigate } from "react-router-dom";
import { useAlert } from "react-alert";
import { useEffect } from "react";
import loginImage from "../../Assets/Images/login updated.png";
import {
  clearError,
  googleSignIn,
  LoadUser,
  LoginUser,
} from "../../Actions/userActions";
import Loader from "../Loader/Loader";
import { GoogleOutlined } from "@ant-design/icons";
import { Button, message } from "antd";

const Login = () => {
  const dispatch = useDispatch();
  const alert = useAlert();
  const navigate = useNavigate();

  const { error, loading, isAuthenticated, user } = useSelector(
    (state) => state.User
  );

  useEffect(() => {
    if (error) {
    message.error(error);
    dispatch(clearError());
    }

    if (isAuthenticated) {
      dispatch(LoadUser());
      if (user.role === "user") {
        navigate(`/${user.name}/${user.role}/Profile`);
        message["success"]("Login Successfully");
      } else if (user.role === "admin") {
        navigate(`/${user.name}/${user.role}/AdminProfile`);
        message["success"]("Login Successfully");
      } else if (user.role === "lead") {
        navigate(`/${user.name}/${user.role}/MyProfile`);
        message["success"]("Login Successfully");
      }else if (user.role === "creator") {
        navigate(`/${user.name}/${user.role}/CreatorProfile`);
        message["success"]("Login Successfully");
      }
    }
  }, [dispatch, alert, navigate, isAuthenticated,error]);

  const handleLogin = (data) => {
    dispatch(LoginUser(data?.email, data?.password));
  };
  const handleGoogleSignIn = () => {
    dispatch(googleSignIn());
  };

  const extraInputs = () => {
    return (
      <>
        <Link to="/forgotpassword">Forgot Password</Link>
      </>
    );
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex justify-center items-center min-h-screen bg-green-200 p-4">
          <div className="bg-white flex flex-col lg:flex-row shadow-lg rounded-2xl overflow-hidden max-w-4xl w-full">
            {/* Left side: Image */}
            <div className="hidden sm:flex w-[50%] flex-col bg-green-100 p-6 justify-center items-center">
               {/* Title */}
               <h1 className="text-3xl font-bold text-green-700 mb-4">Campus Link</h1>
  
               {/* Image */}
               <img
                 src={loginImage}
                 alt="Login"
                 className="w-[80%] h-auto object-contain mb-4 transform scale-90"
               />

               {/* Subtitle */}
               <h2 className="text-xl font-semibold text-gray-800 mb-2">Welcome Mate</h2>
  
               {/* Description */}
               <p className="text-center text-gray-600 px-4 mb-36">
                 Embark on a seamless journey of collaboration, organization, and academic success with Campus Link.
               </p>
            </div>


            {/* Right side: Content */}
            <div className="flex flex-col justify-center items-center p-8 lg:w-[50%]">
        
              {/* Form Section */}
              <div className="p-8 w-full flex flex-col justify-center items-center border-t border-gray-200">
                <h1 className="text-2xl font-semibold text-center my-6">
                  Welcome Back!
                </h1>
                <div className="mb-6">
                  <Button
                    type="default"
                    icon={<GoogleOutlined />}
                    className="mb-3 bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-300 px-6 py-2"
                    onClick={handleGoogleSignIn}
                  >
                    Sign in with Google
                  </Button>
                </div>

                <div className="flex items-center justify-center text-sm text-black mb-3 w-full">
                  <hr className="flex-1" />
                  <span className="mx-2">Or</span>
                  <hr className="flex-1" />
                </div>

                <ReusableForm
                  inputs={loginInputs}
                  onSubmit={handleLogin}
                  butttonTxt="Login"
                  extraInputs={extraInputs()}
                />

                <div className="mt-3 text-center">
                  Not a member?{" "}
                  <Link className="text-blue-500 hover:underline" to="/signup">
                    Register now!
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
