import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAlert } from "react-alert";
import { GoogleOutlined, UserOutlined, MailOutlined, LockOutlined, BankOutlined } from "@ant-design/icons";
import { Button, message } from "antd";
import loginImage from "../../Assets/Images/login updated.png";
import { clearError, googleSignIn, LoadUser, LogoutUser, SignupUser } from "../../Actions/userActions";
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
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [showIdCardModal, setShowIdCardModal] = useState(false);
  const [universityCard, setUniversityCard] = useState(null);
  const [universityCardPreview, setUniversityCardPreview] = useState('');
  const [expandedImage, setExpandedImage] = useState(null);
  const [expandedImageType, setExpandedImageType] = useState(null); // 'avatar' or 'universityCard'
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);
  const hasSignedUp = useRef(false);


   useEffect(() => {
    if (isAuthenticated) {
      dispatch(LogoutUser());
      setTimeout(() => {
        window.location.reload(); 
      }, 1000);
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
  if (error) {
    alert.error(error);
    dispatch(clearError());
  }

  const justSignedUp = localStorage.getItem("fromSignup") === "true";

  if (isAuthenticated && justSignedUp && !hasSignedUp.current) {
    hasSignedUp.current = true;

    localStorage.removeItem("fromSignup"); 

    message.success("Signup Successful");
    setShowWelcomeScreen(true);

    setTimeout(() => {
      navigate(`/${user.name}/${user.role}/Societies`);
    }, 3000);
  }
}, [dispatch, error, alert, navigate, isAuthenticated, user]);


  const handleSignUp = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("universityIdCard", universityCard);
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

    dispatch(googleSignIn(formData));
    setShowIdCardModal(false);
  };
if (showWelcomeScreen) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 text-center px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-3 animate-fade-in">Welcome to Campus Link 🎉</h1>
      <p className="text-gray-700 text-lg max-w-xl">
        You’ve successfully signed up. Let’s get you started by joining your first society!
      </p>
      <div className="mt-6">
        <span className="inline-block animate-pulse text-blue-600 font-medium">
          Redirecting to Societies...
        </span>
      </div>
    </div>
  );
}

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

                  {/* Profile Picture and University Card in the same row */}
                  <div className="grid grid-cols-2 gap-4">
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
                            className="cursor-pointer px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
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
                           className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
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
                            className="cursor-pointer px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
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
      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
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
                  </div>

                  {showIdCardModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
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
                            className="px-4 py-1 border border-gray-400 text-gray-600 rounded hover:bg-gray-100"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleGoogleSignupWithIdCard}
                            className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                            disabled={!universityCard}
                          >
                            Continue
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {expandedImage && (
  <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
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
  </div>
)}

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

export default Signup;