import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { GoogleOutlined, UserOutlined, MailOutlined, LockOutlined, BankOutlined } from "@ant-design/icons";
import { Button, message } from "antd";
import { motion } from "framer-motion";
import loginImage from "../../Assets/Images/login updated.png";
import { clearError, googleSignIn, LoadUser, LogoutUser, SignupUser } from "../../Actions/userActions";
import WelcomeScreen from "./welcomeScreen";
import Loader from "../Loader/Loader";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, loading, isAuthenticated, user } = useSelector((state) => state.User);
  
    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [showIdCardModal, setShowIdCardModal] = useState(false);
  const [universityCard, setUniversityCard] = useState(null);
  const [universityCardPreview, setUniversityCardPreview] = useState('');
  const [expandedImage, setExpandedImage] = useState(null);
  const [expandedImageType, setExpandedImageType] = useState(null); // 'avatar' or 'universityCard'
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);
  const hasSignedUp = useRef(false);

  // Remove the LogoutUser and reload logic to prevent the welcome screen from disappearing

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }

    const justSignedUp = localStorage.getItem("fromSignup") === "true";

    if (isAuthenticated && justSignedUp && !hasSignedUp.current) {
      hasSignedUp.current = true;
      localStorage.removeItem("fromSignup");
      message.success("Signup Successful");
      setShowWelcomeScreen(true);
    }
  }, [dispatch, error, message, isAuthenticated, user]);

  const handleSignUp = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("universityIdCard", universityCard);
    formData.append("avatar", avatar);
    localStorage.setItem("fromSignup", "true");
    dispatch(SignupUser(formData));
  };

  const handleAvatarChange = (e) => {
    const reader = new FileReader();
    const file = e.target.files[0];
    if(file && file.size > 2 * 1024 * 1024) {
      message.error("Avatar must be less than 2MB");
      return;
    }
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

  const handleExpandImage = (imageSrc, type) => {
    setExpandedImage(imageSrc);
    setExpandedImageType(type);
  };

  const handleDeleteImage = (type) => {
    if (type === 'avatar') {
      setAvatar(null);
      setAvatarPreview('');
    } else {
      setUniversityCard(null);
      setUniversityCardPreview('');
    }
  };

  const handleUniversityCardChange = (e) => {
    const reader = new FileReader();
    const file = e.target.files[0];
    if (file && file.size > 2 * 1024 * 1024) {
      message.error("University ID Card must be less than 2MB");
      return;
    }
    reader.onload = () => {
      if (reader.readyState === 2) {
        setUniversityCardPreview(reader.result);
        setUniversityCard(file);
      }
    };
    
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleGoogleSignIn = () => {
    setShowIdCardModal(true);
  };

  const handleGoogleSignupWithIdCard = async () => {
    const formData = new FormData();
    formData.append("universityIdCard", universityCard);
    localStorage.setItem("fromSignup", "true");
    dispatch(googleSignIn(formData));
    setShowIdCardModal(false);
    if(user){
    message.success("Signup Successful");
    setShowWelcomeScreen(true);
    }
  };


  return (
    <>
      {showWelcomeScreen ? (
        <WelcomeScreen  />
      ) : loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="flex w-full h-full">
            {/* Left Section: Branding */}
            <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 flex-col justify-between relative">
              <div className="absolute top-6 left-6">
                <h1 className="text-3xl font-extrabold">CampusLink</h1>
              </div>

              <div className="mt-20">
                <h2 className="text-4xl font-bold mb-4">Welcome Aboard</h2>
                <p className="text-lg">Join our vibrant academic community.</p>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <motion.img
                  src={loginImage}
                  alt="Signup"
                  className="w-80 h-auto object-contain transform scale-90 mr-auto"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 0.9 }}
                  transition={{ duration: 0.6 }}
                />
              </div>

              <div className="mt-auto">
                <p className="text-sm italic mb-2">
                  "CampusLink has transformed how I connect with peers and manage my academic life."
                </p>
                <p className="text-sm font-semibold">Muhammad Tayyab</p>
                <p className="text-xs text-blue-200">Student, University of Engineering and Technology, Lahore</p>
              </div>

              <div className="absolute top-1/2 right-10 w-40 h-40 bg-blue-400 rounded-full opacity-20" />
              <div className="absolute top-1/3 right-20 w-24 h-24 bg-blue-300 rounded-full opacity-20" />
              <div className="absolute bottom-1/4 right-16 w-32 h-32 bg-blue-500 rounded-full opacity-20" />
            </div>

            {/* Right Section: Signup Form */}
            <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center p-8 sm:p-12">
              <div className="max-w-md w-full mx-auto">
                <motion.h3
                  className="text-2xl font-semibold text-gray-800 mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  Create Account
                </motion.h3>
                <motion.p
                  className="text-sm text-gray-600 mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Join our academic community
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Button
                    onClick={handleGoogleSignIn}
                    className="w-full flex items-center justify-center bg-white text-gray-700 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-all mb-6"
                    icon={<GoogleOutlined className="text-lg mr-2" />}
                  >
                    Sign up with Google
                  </Button>
                </motion.div>

                <motion.div
                  className="flex items-center my-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="flex-1 border-t border-gray-300" />
                  <span className="px-4 text-sm text-gray-500">Or continue with</span>
                  <div className="flex-1 border-t border-gray-300" />
                </motion.div>

                <form onSubmit={handleSignUp} className="space-y-4">
                  {/* Name Input */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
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
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
                        required
                      />
                    </div>
                  </motion.div>

                  {/* Email Input */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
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
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
                        required
                      />
                    </div>
                  </motion.div>

                  {/* Password Input */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                      <div className="relative">
                        <LockOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
                          required
                        />
                        <button
                          type="button"
                          onClick={togglePasswordVisibility}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          tabIndex={-1}
                        >
                          {showPassword ? (
                            <svg
                              className="w-5 h-5 text-gray-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                              ></path>
                            </svg>
                          ) : (
                            <svg
                              className="w-5 h-5 text-gray-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              ></path>
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              ></path>
                            </svg>
                          )}
                        </button>
                      </div>
                  </motion.div>

                  {/* Profile Picture and University Card in the same row */}
                  <motion.div
                    className="grid grid-cols-2 gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                  >
                    {/* Profile Picture */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Profile Picture
                      </label>
                      <div className="flex items-center space-x-2">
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
                            className="cursor-pointer px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                          >
                            Choose
                          </label>
                        </div>
                        {avatarPreview ? (
                          <div className="relative group">
                            <img
                              src={avatarPreview}
                              alt="Avatar Preview"
                              className="w-10 h-10 rounded-full object-cover border-2 border-blue-200 cursor-pointer"
                              onClick={() => handleExpandImage(avatarPreview, 'avatar')}
                            />
                            <button
                              onClick={() => handleDeleteImage('avatar')}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                              title="Remove"
                            >
                              ×
                            </button>
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <UserOutlined className="text-gray-400" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* University Card */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        University ID Card
                      </label>
                      <div className="flex items-center space-x-2">
                        <div className="relative">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleUniversityCardChange}
                            className="hidden"
                            id="university-card-upload"
                          />
                          <label
                            htmlFor="university-card-upload"
                            className="cursor-pointer px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                          >
                            Choose
                          </label>
                        </div>
                        {universityCardPreview ? (
                          <div className="relative group">
                            <img
                              src={universityCardPreview}
                              alt="University Card Preview"
                              className="w-10 h-10 rounded object-cover border-2 border-blue-200 cursor-pointer"
                              onClick={() => handleExpandImage(universityCardPreview, 'universityCard')}
                            />
                            <button
                              onClick={() => handleDeleteImage('universityCard')}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                              title="Remove"
                            >
                              ×
                            </button>
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded bg-gray-200 flex items-center justify-center">
                            <BankOutlined className="text-gray-400" />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {showIdCardModal && (
                    <motion.div
                      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="bg-white rounded-lg shadow-lg p-6 w-96 relative">
                        <h2 className="text-lg font-semibold mb-4 text-center text-gray-800">Upload University ID Card</h2>
                        <div className="flex flex-col items-center mb-4">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleUniversityCardChange}
                            className="mb-2 w-full"
                          />
                          {universityCardPreview && (
                            <img
                              src={universityCardPreview}
                              alt="University Card Preview"
                              className="w-32 h-auto mt-2 border rounded"
                            />
                          )}
                        </div>
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => setShowIdCardModal(false)}
                            className="px-4 py-1 border border-gray-400 text-gray-600 rounded-lg hover:bg-gray-100 transition-all"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleGoogleSignupWithIdCard}
                            className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
                            disabled={!universityCard}
                          >
                            Continue
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {expandedImage && (
                    <motion.div
                      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="relative bg-white rounded-lg max-w-4xl max-h-[90vh]">
                        <div className="absolute top-2 right-2 flex space-x-2 z-10">
                          <button
                            onClick={() => handleDeleteImage(expandedImageType)}
                            className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600"
                            title="Delete image"
                          >
                            ✕
                          </button>
                          <button
                            onClick={() => setExpandedImage(null)}
                            className="p-2 bg-gray-500 text-white rounded-full hover:bg-gray-600"
                            title="Close"
                          >
                            ×
                          </button>
                        </div>
                        <img
                          src={expandedImage}
                          alt="Expanded preview"
                          className="w-full h-full object-contain max-h-[85vh] p-4"
                        />
                      </div>
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    <Button
                      htmlType="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all"
                    >
                      Create Account
                    </Button>
                  </motion.div>

                  <motion.p
                    className="text-center text-sm text-gray-600 mt-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                  >
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Log in here
                    </Link>
                  </motion.p>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Signup;