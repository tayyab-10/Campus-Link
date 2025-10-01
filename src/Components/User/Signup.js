import { useState, useEffect, useRef } from 'react';
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { GoogleOutlined, UserOutlined, MailOutlined, LockOutlined, CloseOutlined, DeleteOutlined } from "@ant-design/icons";
import { Button, message } from "antd";
import { motion, AnimatePresence } from "framer-motion";
import loginImage from "../../Assets/Images/login updated.png";
import { clearError, googleSignIn, LoadUser, LogoutUser, SignupUser } from "../../Actions/userActions";
import WelcomeScreen from "./welcomeScreen";
import Loader from "../Loader/Loader";
import { universities } from '../../Constants/UserConstants';
import { customSelectStyles, CustomOption, CustomSingleValue, CustomDropdownIndicator } from './DropdownStyles';
import MetaData from '../Layout/MetaData';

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
  const [selectedUniversity, setSelectedUniversity] = useState(null);
  const [showUniversityModal, setShowUniversityModal] = useState(false);
  const [expandedImage, setExpandedImage] = useState(null);
  const [expandedImageType, setExpandedImageType] = useState(null); // 'avatar' or 'universityCard'
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);
  // No need for searchUniversity state with react-select
  const hasSignedUp = useRef(false);

  // Prepare options for react-select
  const universityOptions = universities.map(u => ({ value: u, label: u }));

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
    }, [dispatch, error, isAuthenticated, user]);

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
    }
    setExpandedImage(null);
  };

  // Google sign-in: require university selection first
  const handleGoogleSignIn = () => {
    setShowUniversityModal(true);
  };

  const handleGoogleSignupWithUniversity = async () => {
    if (!selectedUniversity) {
      message.error("Please select your university.");
      return;
    }
    const formData = new FormData();
    formData.append("university", selectedUniversity.value);
    localStorage.setItem("fromSignup", "true");
    dispatch(googleSignIn(formData));
    setShowUniversityModal(false);
    if(user){
      message.success("Signup Successful");
      setShowWelcomeScreen(true);
    }
  };
  // Handle signup form submission
  const handleSignUp = (e) => {
    e.preventDefault();
    if (!selectedUniversity) {
      message.error("Please select your university.");
      return;
    }
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("university", selectedUniversity.value);
    if (avatar) formData.append("avatar", avatar);
    localStorage.setItem("fromSignup", "true");
    dispatch(SignupUser(formData));
  };
  return (
    <>
    <MetaData title={"Signup - Campus Link"} />
      {showWelcomeScreen ? (
        <WelcomeScreen  />
      ) : loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="flex w-full h-full">
            {/* Left Section: Branding */}
          <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 flex-col relative overflow-hidden">
  <div>
    <motion.h2 
      className="text-4xl font-bold mb-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      Welcome Aboard
    </motion.h2>
    <motion.p 
      className="text-lg mb-4"
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      Join our vibrant academic community.
    </motion.p>
  </div>
  
  <div className="flex items-start justify-center mt-0 mb-2 mr-36" style={{ minHeight: '220px' }}>
    <motion.img
      src={loginImage}
      alt="Signup"
      className="w-80 h-auto object-contain"
      initial={{ 
        opacity: 0, 
        scale: 0.8,
        rotate: -5,
        y: 20
      }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        rotate: 0,
        y: 0
      }}
      transition={{ 
        duration: 0.8,
        ease: "easeOut",
        delay: 0.6
      }}
      whileHover={{
        scale: 1.05,
        rotate: 1,
        transition: { duration: 0.3 }
      }}
    />
  </div>
  
  <motion.div 
    className="mt-0"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, delay: 1.2 }}
  >
    <p className="text-sm italic mb-2">
      "CampusLink has transformed how I connect with peers and manage my academic life."
    </p>
    <p className="text-sm font-semibold">Muhammad Tayyab</p>
    <p className="text-xs text-blue-200">Student, University of Engineering and Technology, Lahore</p>
  </motion.div>
  
  {/* Animated background circles */}
  <motion.div 
    className="absolute top-1/4 right-10 w-40 h-40 bg-blue-400 rounded-full opacity-20"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 0.2 }}
    transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
  />
  <motion.div 
    className="absolute top-[16%] right-20 w-24 h-24 bg-blue-300 rounded-full opacity-20"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 0.2 }}
    transition={{ duration: 1, delay: 1, ease: "easeOut" }}
  />
  <motion.div 
    className="absolute top-[38%] right-16 w-32 h-32 bg-blue-500 rounded-full opacity-20"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 0.2 }}
    transition={{ duration: 1.4, delay: 0.6, ease: "easeOut" }}
  />

  {/* Floating particles animation */}
  <motion.div 
    className="absolute top-1/3 left-8 w-3 h-3 bg-white rounded-full opacity-10"
    animate={{
      y: [0, -15, 0],
      opacity: [0.1, 0.2, 0.1],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
  <motion.div 
    className="absolute bottom-1/4 left-16 w-2 h-2 bg-white rounded-full opacity-15"
    animate={{
      y: [0, -10, 0],
      opacity: [0.15, 0.25, 0.15],
    }}
    transition={{
      duration: 3.5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 0.5,
    }}
  />
  <motion.div 
    className="absolute top-1/2 left-24 w-4 h-4 bg-white rounded-full opacity-5"
    animate={{
      y: [0, -12, 0],
      opacity: [0.05, 0.15, 0.05],
    }}
    transition={{
      duration: 4.2,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1,
    }}
  />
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
                    className="w-full flex items-center justify-center bg-white text-gray-700 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-all mb-6 shadow-sm hover:shadow-md"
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
                        placeholder="Muhammad Tayyab"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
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
                        placeholder="mu.tayyab001@gmail.com"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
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
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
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

                  {/* University Dropdown */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.75 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      University
                    </label>
                    <Select
                      options={universityOptions}
                      value={selectedUniversity}
                      onChange={setSelectedUniversity}
                      placeholder="Select your university..."
                      isClearable
                      isSearchable
                      classNamePrefix="react-select"
                       styles={customSelectStyles}
  components={{
    Option: CustomOption,
    SingleValue: CustomSingleValue,
    DropdownIndicator: CustomDropdownIndicator,
  }}
                    />
                  </motion.div>

                  {/* Profile Picture */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                  >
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
                          className="cursor-pointer px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-all bg-white shadow-sm hover:shadow-md flex items-center"
                        >
                          <UserOutlined className="mr-2" />
                          Choose Image
                        </label>
                      </div>
                      {avatarPreview ? (
                        <div className="relative group">
                          <img
                            src={avatarPreview}
                            alt="Avatar Preview"
                            className="w-12 h-12 rounded-full object-cover border-2 border-blue-200 cursor-pointer shadow-sm"
                            onClick={() => handleExpandImage(avatarPreview, 'avatar')}
                          />
                          <button
                            onClick={() => handleDeleteImage('avatar')}
                            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-xs shadow-md"
                            title="Remove"
                          >
                            ×
                          </button>
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center border border-gray-300 shadow-sm">
                          <UserOutlined className="text-gray-400" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Upload a profile picture (optional, max 2MB)</p>
                  </motion.div>

                  <AnimatePresence>
                    {expandedImage && (
                      <motion.div
                        className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="relative bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-hidden shadow-xl">
                          <div className="absolute top-4 right-4 flex space-x-2 z-10">
                            <button
                              onClick={() => handleDeleteImage(expandedImageType)}
                              className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-md flex items-center justify-center"
                              title="Delete image"
                            >
                              <DeleteOutlined className="text-sm" />
                            </button>
                            <button
                              onClick={() => setExpandedImage(null)}
                              className="p-2 bg-gray-500 text-white rounded-full hover:bg-gray-600 shadow-md flex items-center justify-center"
                              title="Close"
                            >
                              <CloseOutlined className="text-sm" />
                            </button>
                          </div>
                          <img
                            src={expandedImage}
                            alt="Expanded preview"
                            className="w-full h-full object-contain max-h-[85vh] p-8"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    <Button
                      htmlType="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg transition-all shadow-md hover:shadow-lg font-medium"
                      size="large"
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

          {/* University Selection Modal for Google Signup */}
          <AnimatePresence>
            {showUniversityModal && (
              <motion.div
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold text-gray-800">Select Your University</h2>
                      <button 
                        onClick={() => setShowUniversityModal(false)}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <CloseOutlined />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      To sign up with Google, please select your university first.
                    </p>
                    <Select
                      options={universityOptions}
                      value={selectedUniversity}
                      onChange={setSelectedUniversity}
                      placeholder="Select your university..."
                      isClearable
                      isSearchable
                      classNamePrefix="react-select"
                       styles={customSelectStyles}
  components={{
    Option: CustomOption,
    SingleValue: CustomSingleValue,
    DropdownIndicator: CustomDropdownIndicator,
  }}
                    />
                  </div>
                  <div className="flex justify-end p-6 bg-gray-50">
                    <button
                      onClick={() => setShowUniversityModal(false)}
                      className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-all mr-3 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleGoogleSignupWithUniversity}
                      className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                      disabled={!selectedUniversity}
                    >
                      Continue with Google
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
};

export default Signup;