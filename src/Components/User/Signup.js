import { useState,useEffect} from 'react';
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAlert } from "react-alert";
import { GoogleOutlined, UserOutlined, MailOutlined, LockOutlined, BankOutlined } from "@ant-design/icons";
import { Button } from "antd";
import loginImage from "../../Assets/Images/login updated.png";
import { clearError, googleSignIn, LoadUser, SignupUser } from "../../Actions/userActions";
import Loader from "../Loader/Loader";

const Signup = () => {
  const dispatch = useDispatch();
  const alert = useAlert();
  const navigate = useNavigate();
  const { error, loading, isAuthenticated, user } = useSelector((state) => state.User);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [university, setUniversity] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearError());
    }

    if (isAuthenticated) {
      dispatch(LoadUser());
      alert.success("Signup Successful");
      navigate(`/${user.name}/${user.role}/Profile`);
    }
  }, [dispatch, error, alert, navigate, isAuthenticated, user]);

  const handleSignUp = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("university", university);
    formData.append("avatar", avatar);
    dispatch(SignupUser(formData));
  };

  const handleAvatarChange = (e) => {
    const reader = new FileReader();
    const file = e.target.files[0];
    
    reader.onload = () => {
      if (reader.readyState === 2) {
        setAvatarPreview(reader.result);
        setAvatar(file);
      }
    };
    
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleGoogleSignIn = () => {
    dispatch(googleSignIn());
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="flex w-full h-full">
            {/* Left Section: Branding */}
            <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-600 to-blue-900 text-white p-10 flex-col justify-between relative">
              <div className="absolute top-6 left-6">
                <h1 className="text-2xl font-bold">CampusLink</h1>
              </div>

              <div className="mt-20">
                <h2 className="text-4xl font-bold mb-4">Welcome Aboard</h2>
                <p className="text-lg">Start your academic journey with us.</p>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <img
                  src={loginImage}
                  alt="Signup"
                  className="w-80 h-auto object-contain transform scale-90 mr-auto"
                />
              </div>

              <div className="mt-auto">
            <p className="text-sm italic mb-2">
              "CampusLink has transformed how I connect with my peers and manage my academic life."
            </p>
            <p className="text-sm font-semibold">Muhammad Tayyab</p>
            <p className="text-xs text-gray-200">Student, University of Engineering and Technology, Lahore</p>
          </div>


              <div className="absolute top-1/2 right-10 w-40 h-40 bg-blue-400 rounded-full opacity-20"></div>
              <div className="absolute top-1/3 right-20 w-24 h-24 bg-blue-300 rounded-full opacity-20"></div>
              <div className="absolute bottom-1/4 right-16 w-32 h-32 bg-blue-500 rounded-full opacity-20"></div>
            </div>

            {/* Right Section: Signup Form */}
            <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center p-8 sm:p-12">
              <div className="max-w-md w-full mx-auto">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Create Account</h3>
                <p className="text-sm text-gray-600 mb-6">Join our academic community</p>

                <Button
                  onClick={handleGoogleSignIn}
                  className="w-full flex items-center justify-center bg-white text-gray-700 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-all mb-6"
                  icon={<GoogleOutlined className="text-lg mr-2" />}
                >
                  Sign up with Google
                </Button>

                <div className="flex items-center my-6">
                  <div className="flex-1 border-t border-gray-300"></div>
                  <span className="px-4 text-sm text-gray-500">Or continue with</span>
                  <div className="flex-1 border-t border-gray-300"></div>
                </div>

                <form onSubmit={handleSignUp} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <UserOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <MailOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@university.edu"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <LockOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* University Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      University
                    </label>
                    <div className="relative">
                      <BankOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                        placeholder="University Name"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Avatar Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Picture
                    </label>
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          className="hidden"
                          id="avatar-upload"
                        />
                        <label
                          htmlFor="avatar-upload"
                          className="cursor-pointer px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Choose File
                        </label>
                      </div>
                      {avatarPreview && (
                        <img
                          src={avatarPreview}
                          alt="Avatar Preview"
                          className="w-12 h-12 rounded-full object-cover border-2 border-blue-200"
                        />
                      )}
                    </div>
                  </div>

                  <Button
                    htmlType="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors"
                  >
                    Create Account
                  </Button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Log in here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Signup