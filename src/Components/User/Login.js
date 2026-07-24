import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button, message, Modal } from "antd";
import Select from "react-select";
import axios from "axios";
import { clearError, googleSignIn, LoadUser, LoginUser, updateUserUniversity } from "../../Actions/userActions";
import { universities } from '../../Constants/UserConstants';
import { customSelectStyles, CustomOption, CustomSingleValue, CustomDropdownIndicator } from './DropdownStyles';
import { useDispatch, useSelector } from "react-redux";
import { GoogleOutlined } from "@ant-design/icons";
import loginImage from "../../Assets/Images/login updated.png";
import { getUserSocieties } from "../../Actions/societyactions";
import { store } from "../../Store/store"; // adjust path as needed
import { setSelectedSociety } from "../../Utils/societyStorage";
import { clearAuthToken, setAuthToken } from "../../Utils/authToken";
import { motion, AnimatePresence } from "framer-motion";
import MetaData from "../Layout/MetaData";

const API_BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

/** Memberships that count as "joined" for post-login routing. */
const JOINED_STATUSES = new Set(["approved", "active"]);
const STAFF_ROLES = new Set(["admin", "vice-president", "lead"]);

const pathForSocietyRole = (role) => {
  switch (role) {
    case "admin":
      return "/president/profile";
    case "vice-president":
      return "/vice-president/profile";
    case "lead":
      return "/lead/profile";
    case "member":
    default:
      return "/Profile";
  }
};

/**
 * Decide where to send the user after login.
 * Platform User.role: "creator" | "user" (and legacy values like "admin" on User).
 * Society role lives on SocietyMember.role — that drives president/VP/lead/member UI.
 */
const resolvePostLoginDestination = (user, societies) => {
  if (!user?._id) return null;

  if (user.role === "creator") {
    return { path: "/creator/profile", state: undefined };
  }

  const list = Array.isArray(societies) ? societies : [];

  // Usable memberships: joined, or staff roles (president etc. must never be blocked by status quirks)
  const usable = list.filter((m) => {
    if (!m?.societyId) return false;
    if (m.status === "rejected") return false;
    if (JOINED_STATUSES.has(m.status)) return true;
    if (STAFF_ROLES.has(m.role)) return true;
    return false;
  });

  if (usable.length === 0) {
    return {
      path: "/societies",
      state: {
        message:
          "You are not part of any society yet. Join a society to get started.",
      },
    };
  }

  if (usable.length === 1) {
    const membership = usable[0];
    const societyId =
      membership.societyId?._id || membership.societyId || null;
    return {
      path: pathForSocietyRole(membership.role),
      state: { societyId },
      societyId,
    };
  }

  return {
    path: "/select-society",
    state: { user, societies: usable },
  };
};

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // MFA state
  const [isOtpModalVisible, setIsOtpModalVisible] = useState(false);
  const [pendingUserId, setPendingUserId] = useState(null);
  const [navigated, setNavigated] = useState(false);
  const [loginTriggered, setLoginTriggered] = useState(false);

  const { error: loginError , isAuthenticated, user } = useSelector((state) => state.User);
  const {
    societies,
    loading: societiesLoading,
    error: societiesError,
  } = useSelector((state) => state.GetSocieties);

  // University selection for Google login (if missing)
  const [showUniversityModal, setShowUniversityModal] = useState(false);
  const [selectedUniversity, setSelectedUniversity] = useState(null);
  const [updatingUniversity, setUpdatingUniversity] = useState(false);
  const universityOptions = universities.map(u => ({ value: u, label: u }));

  // Fresh login page → clear stale auth/society state
  useEffect(() => {
    clearAuthToken();
    dispatch({ type: "LOGOUT_USER" });
  }, [dispatch]);

  // Reset navigation gates when the session ends (do NOT fetch societies here —
  // user._id is often still undefined when isAuthenticated flips, which races
  // the real fetch in handleLogin / OTP / Google and empties Redux in production).
  useEffect(() => {
    if (!isAuthenticated) {
      setLoginTriggered(false);
      setNavigated(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (loginError) {
      message.error(loginError || "Some error has occurred");
      dispatch(clearError());
    }
  }, [loginError, dispatch]);

  // Post-login routing — runs only after handlers set loginTriggered=true
  // and getUserSocieties has finished (loading === false).
  useEffect(() => {
    if (navigated || !loginTriggered) return;
    if (!isAuthenticated || !user?._id) return;
    if (societiesLoading) return;

    if (societiesError) {
      setLoginTriggered(false);
      message.error(
        typeof societiesError === "string"
          ? societiesError
          : "Could not load your societies. Please try again."
      );
      return;
    }

    const destination = resolvePostLoginDestination(user, societies);
    if (!destination) return;

    setNavigated(true);
    setLoginTriggered(false);

    if (destination.societyId) {
      setSelectedSociety(destination.societyId);
    }

    navigate(destination.path, {
      state: destination.state,
      replace: true,
    });
  }, [
    navigated,
    loginTriggered,
    isAuthenticated,
    user,
    societies,
    societiesLoading,
    societiesError,
    navigate,
  ]);

  // 1) Email/Password login
// 1) Email/Password login
const handleLogin = async (e) => {
  e.preventDefault();

  // 🚫 Make sure previous success can't leak into this attempt
  setLoginTriggered(false);
  setNavigated(false);

  setLoading(true);

  // Optionally clear stale auth state
  await dispatch({ type: 'LOGOUT_USER' });
  clearAuthToken();

  try {
    const result = await dispatch(LoginUser(email, password));

    if (result?.isMFAEnabled) {
      setPendingUserId(result.userId);
      setIsOtpModalVisible(true);
      message.success(result.message || "OTP sent to your email");
      return;
    }

    if (result?.success) {
      // Prefer user from login body — LoadUser often 401s in production when
      // cross-origin cookies are blocked (Bearer token is set in LoginUser).
      if (result.token) setAuthToken(result.token);

      let updatedUser = result.user || store.getState().User.user;
      if (!updatedUser?._id) {
        await dispatch(LoadUser());
        updatedUser = store.getState().User.user;
      }

      if (!updatedUser?._id) {
        setLoginTriggered(false);
        message.error("Login succeeded but user profile could not be loaded.");
        return;
      }

      await dispatch(getUserSocieties(updatedUser._id));
      setLoginTriggered(true);
      return;
    }

    // Explicit fail path
    setLoginTriggered(false);
    await dispatch({ type: 'LOGOUT_USER' });
    message.error(loginError || "Login failed.");
  } catch (err) {
    // Explicit fail path
    setLoginTriggered(false);
    await dispatch({ type: 'LOGOUT_USER' });
    message.error(err?.message || "Login failed. Try again with valid credentials.");
  } finally {
    setLoading(false);
  }
};

  // 2) Verify OTP
  const handleOtpVerify = async () => {
    setOtpLoading(true);
    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/api/mfa/verify-OTP`,
        { email, otp },
        { withCredentials: true }
      );
      if (data?.token) setAuthToken(data.token);
      setIsOtpModalVisible(false);
      await dispatch(LoadUser());
      const updatedUser = data?.user || store.getState().User.user;
      if (updatedUser?._id) {
        await dispatch(getUserSocieties(updatedUser._id));
      }
      setLoginTriggered(true); // Ensure navigation useEffect runs after OTP
      message.success("OTP verified, welcome!");
      // Navigation will be handled by useEffect
    } catch (err) {
      console.error("OTP verify error:", err);
      message.error(err.response?.data?.message || "OTP verification failed");
    } finally {
      setOtpLoading(false);
    }
  };


const handleGoogleSignIn = async () => {
  setGoogleLoading(true);
  setLoginTriggered(false);
  setNavigated(false);
  try {
    await dispatch(googleSignIn());
    const updatedUser = store.getState().User.user;
    if (updatedUser?._id) {
      // If university is missing, prompt for it
      if (!updatedUser.university) {
        setShowUniversityModal(true);
      } else {
        await dispatch(getUserSocieties(updatedUser._id));
        setLoginTriggered(true);
      }
    } else {
      await dispatch({ type: 'LOGOUT_USER' });
      message.error("User not loaded after Google sign-in");
    }
  } catch (error) {
    setLoginTriggered(false);
    await dispatch({ type: 'LOGOUT_USER' });
    console.error("Google Sign-In error:", error);
    message.error("Google Sign-In failed");
  } finally {
    setGoogleLoading(false);
  }
};

// Update university for user after Google login
const handleUniversitySubmit = async () => {
  if (!selectedUniversity) {
    message.error("Please select your university.");
    return;
  }
  setUpdatingUniversity(true);

  try {
    await dispatch(updateUserUniversity(selectedUniversity.value));
    await dispatch(LoadUser()); // <-- await here
    const updatedUser = store.getState().User.user;
    if (updatedUser?._id) {
      await dispatch(getUserSocieties(updatedUser._id));
      setShowUniversityModal(false);
      setLoginTriggered(true);
      message.success("University updated successfully!");
    }
  } catch (err) {
    message.error("Failed to update university. Please try again.");
  } finally {
    setUpdatingUniversity(false);
  }
};


  // Cancel OTP
  const handleModalCancel = () => {
    setIsOtpModalVisible(false);
    message.warning("OTP flow cancelled");
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

 
  // OTP Modal
  const renderOtpModal = () => (
    <Modal
      title={
        <div className="text-center">
          <h3 className="text-2xl font-bold text-blue-600">
            Two-Factor Authentication
          </h3>
          <p className="text-gray-600 mt-2">Enter the verification code</p>
        </div>
      }
      open={isOtpModalVisible}
      onCancel={handleModalCancel}
      footer={null}
      centered
      width={400}
      maskClosable={false}
    >
      <div className="p-4">
        <div className="text-center mb-6">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <p className="text-gray-700">
            We've sent a 6-digit verification code to
            <br />
            <span className="font-semibold">{email}</span>
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Verification Code
          </label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            maxLength={6}
          />
        </div>

        <button
          onClick={handleOtpVerify}
          disabled={otpLoading || otp.length < 6}
          className={`w-full py-3 px-4 rounded-lg font-medium text-white ${
            otpLoading || otp.length < 6
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          } transition-colors`}
        >
          {otpLoading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Verifying...
            </span>
          ) : (
            "Verify & Continue"
          )}
        </button>

        <div className="mt-4 text-center text-sm text-gray-600">
          Didn't receive code?{" "}
          <button
            className="text-blue-600 hover:underline focus:outline-none"
            onClick={() => {
              handleLogin({ preventDefault: () => {} });
              message.info("New OTP sent to your email");
            }}
          >
            Resend
          </button>
        </div>
      </div>
    </Modal>
  );

  return (
    <>
      <MetaData title={"Login - Campus Link"} />
      <div className="min-h-screen h-screen flex items-center justify-center bg-gray-100">
        {renderOtpModal()}
        {/* University Modal for Google login if missing */}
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
                      ×
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    To continue, please select your university.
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
                    onClick={handleUniversitySubmit}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                    disabled={!selectedUniversity || updatingUniversity}
                  >
                    {updatingUniversity ? 'Saving...' : 'Continue'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      {/* Main Container - Full Width and Height */}
      <div className="flex flex-col lg:flex-row w-full h-full min-h-screen">
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 flex-col relative overflow-hidden">
  <div>
    <motion.h2 
      className="text-4xl font-bold mb-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      Welcome Back
    </motion.h2>
    <motion.p 
      className="text-lg mb-4"
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      Your Community awaits. Sign in to continue your journey.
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
    className="absolute top-[35%] right-10 w-40 h-40 bg-blue-400 rounded-full opacity-20"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 0.2 }}
    transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
  />
  <motion.div 
    className="absolute top-[22%] right-20 w-24 h-24 bg-blue-300 rounded-full opacity-20"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 0.2 }}
    transition={{ duration: 1, delay: 1, ease: "easeOut" }}
  />
  <motion.div 
    className="absolute top-[54%] right-16 w-32 h-32 bg-blue-500 rounded-full opacity-20"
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


        {/* Right Section: Login Form */}
  <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center p-4 sm:p-8 rounded-none lg:rounded-xl shadow-md h-full min-h-screen lg:min-h-0">
          <form
            onSubmit={handleLogin}
            autoComplete="on"
            className="flex flex-col"
          >
            {/* Sign In Header */}
            <h3 className="text-2xl font-semibold mb-2">Sign in</h3>
            <p className="text-sm text-gray-500 mb-6">
              Enter your credentials to continue
            </p>

            {/* Google Sign In Button */}
            <Button
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center bg-white text-gray-700 py-2.5 rounded-md border border-gray-300 hover:bg-gray-100 transition-all duration-200 mb-6"
              icon={<GoogleOutlined className="text-xl mr-2" />}
            >
              Sign in with Google
            </Button>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-gray-300" />
              <span className="px-4 text-sm text-gray-400">Or continue with</span>
              <div className="flex-1 h-px bg-gray-300" />
            </div>
            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  autoComplete="email"
                />
                <svg
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                  ></path>
                </svg>
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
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
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember-me"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 text-sm text-gray-600"
                >
                  Remember me
                </label>
              </div>
              <Link
                to="/forgotpassword"
                className="text-sm text-blue-600 hover:underline"
                onClick={() => navigate("/forgotpassword")}
              >
                Forgot password ?
              </Link>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900 transition-colors duration-300 disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin h-5 w-5 text-white mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  Loading...
                </div>
              ) : (
                "Sign In"
              )}
            </button>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-600 mt-4">
              Don't have an account?{" "}
              <Link to="/signup" className="text-blue-600 hover:underline">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
    </>
  );
};


export default Login;