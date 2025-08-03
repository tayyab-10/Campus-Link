import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const WelcomeScreen = () => {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.User);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const socialLinks = [
    { icon: "🌐", url: "#", label: "Portfolio" },
    { icon: "💼", url: "#", label: "LinkedIn" },
    { icon: "🐙", url: "#", label: "GitHub" },
    { icon: "📧", url: "mailto:mu.tayyab001@gmail.com", label: "Email" }
  ];

  const handleDashboardClick = () => {
    if (loaded && user && user.name && user.role) {
      navigate(`/${user.name}/${user.role}/Societies`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4 md:p-8">
      {/* Main Card Container */}
      <motion.div 
        className="bg-white rounded-xl shadow-2xl overflow-hidden w-full max-w-5xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row">
          {/* Left Column - Founder Profile */}
          <div className="md:w-2/5 bg-gradient-to-b from-blue-700 to-blue-800 p-8 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 opacity-10 pattern-dots pattern-blue-400 pattern-size-4" />
            
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="relative mb-6"
            >
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                alt="Founder"
                className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-full shadow-md">
                <div className="bg-blue-600 text-white p-1.5 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </motion.div>

            <div className="text-center text-white mb-6">
              <h3 className="text-xl font-bold mb-1">Muhammad Tayyab</h3>
              <p className="text-blue-200 mb-3">Founder & Lead Developer</p>
              <div className="h-px w-16 bg-blue-400 mx-auto mb-4" />
              <p className="text-blue-100 text-sm max-w-xs">
                Computer Science Graduate passionate about building tools that enhance student connectivity
              </p>
            </div>

            {/* Social Links */}
            <div className="w-full px-4">
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center justify-center space-x-2 transition-colors"
                    whileHover={{ y: -2 }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span className="text-xs text-white font-medium">{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Welcome Content */}
          <div className="md:w-3/5 p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {/* Congratulations Header */}
              <div className="flex items-center mb-6">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                    Congratulations! 🎉
                  </h1>
                  <p className="text-blue-600 font-medium">
                    You're now part of Campus Link
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="ml-3 text-2xl"
                >
                  👏
                </motion.div>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">
                Welcome to our academic community! We're thrilled you've joined <strong>{loaded ? "10,852" : "..."}</strong> students and <strong>{loaded ? "243" : "..."}</strong> campus organizations using Campus Link to connect and collaborate.
              </p>

              {/* Key Benefits */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                  Your Campus Link Benefits
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-1 mr-2">
                      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>Connect with students across all departments</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-1 mr-2">
                      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>Discover and join campus societies</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-1 mr-2">
                      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>Get personalized event recommendations</span>
                  </li>
                </ul>
              </div>

              {/* Progress Indicator */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700">
                    {loaded ? "Account ready!" : "Preparing your account..."}
                  </span>
                  <span className="text-xs text-gray-500">
                    {loaded ? "100%" : "..."}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div 
                    className="bg-blue-600 h-2 rounded-full" 
                    initial={{ width: 0 }}
                    animate={{ width: loaded ? "100%" : "65%" }}
                    transition={{ duration: 1.5 }}
                  />
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                onClick={handleDashboardClick}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg shadow hover:shadow-lg transition-all flex items-center justify-center"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={!loaded}
              >
                {loaded ? (
                  <>
                    Explore Societies
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </>
                ) : (
                  <>
                    Setting Up Your Experience
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </>
                )}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WelcomeScreen;