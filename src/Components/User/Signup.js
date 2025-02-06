import { useDispatch, useSelector } from "react-redux";
import { registerInputs } from "../../Constants/Formconstants";
import ReusableForm from "../ReusableForm/ReusableForm";
import { Link, useNavigate } from "react-router-dom";
import { useAlert } from "react-alert";
import { useEffect } from "react";
import loginImage from "../../Assets/Images/login updated.png";
import {
  clearError,
  googleSignIn,
  LoadUser,
  SignupUser,
} from "../../Actions/userActions";
import Loader from "../Loader/Loader";
import { GoogleOutlined } from "@ant-design/icons";
import { Button } from "antd";

const Signup = () => {
  const dispatch = useDispatch();
  const alert = useAlert();
  const navigate = useNavigate();

  const { error, loading, isAuthenticated,user} = useSelector(
    (state) => state.User
  );

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearError());
    }

    if (isAuthenticated) {
      dispatch(LoadUser());
      alert.success("Signup Successfully");
      navigate(`/${user.name}/${user.role}/Profile`);
    }
  }, [dispatch, error, alert, navigate, isAuthenticated]);

  const handleSignUp = async (data) => {
    const formData = new FormData();
    formData.append("name", data?.name);
    formData.append("email", data?.email);
    formData.append("password", data?.password);
    formData.append("university", data?.university);
    formData.append("department", data?.department);
    formData.append("avatar", data?.avatar);
    dispatch(SignupUser(formData));
  };
  const handleGoogleSignIn = () => {
    dispatch(googleSignIn());
  };
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex justify-center items-center min-h-screen bg-green-200 p-4">
          <div className="bg-white flex flex-col lg:flex-row shadow-lg rounded-2xl overflow-hidden max-w-4xl w-full">
             {/* Left side: Image */}
             <div className="hidden sm:flex w-[50%] flex-col bg-green-100 p-6 justify-center items-center mb-[35%]">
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
  <p className="text-center text-gray-600 px-4">
    Embark on a seamless journey of collaboration, organization, and academic success with Campus Link.
  </p>
</div>

            {/* Right side: Form */}
            <div className="p-8 w-full md:w-1/2 flex flex-col justify-center items-center border-l-2 border-gray-300 rounded-l-lg h-full">
              <div className="mb-6">
                <Button
                  type="default"
                  icon={<GoogleOutlined />}
                  className="mb-3 p-6 bg-blue-500 text-white"
                  onClick={handleGoogleSignIn}
                >
                  Sign up with Google
                </Button>
              </div>
              <div className="flex items-center justify-center text-sm text-black w-full">
                <hr className="flex-1" />
                <span className="mx-2">Or</span>
                <hr className="flex-1" />
              </div>
              <ReusableForm
                inputs={registerInputs}
                onSubmit={handleSignUp}
                butttonTxt="Signup"
              />
              <div className="text-center mt-3">
                <span className="font-normal">Already a member?</span>
                <Link
                  to="/login"
                  className="text-blue-500 hover:underline ml-1"
                >
                  Login here!
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Signup;
