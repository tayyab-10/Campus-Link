import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchFormBySocietyId } from "../../Actions/formActions";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { clearSocietyMembers } from "../../Actions/societyactions";

const SocietyCard = ({ society, fetchedLeads }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [societyForm, setSocietyForm] = useState(null);
  const { form } = useSelector((state) => state.GetForm);


  useEffect(() => {
    return () => {
      // Clear society members when component unmounts
      dispatch(clearSocietyMembers());
    };
  }, [dispatch]);
  // Fetch form when component mounts or society changes
  useEffect(() => {
    const fetchForm = async () => {
      await dispatch(fetchFormBySocietyId(society._id));
      if (form?._id && form.societyId === society._id) {
        setSocietyForm(form);
      }
    };
    
    fetchForm();
  }, [society._id, dispatch]);

  // Navigate to detailed society page
  const handleCardClick = () => {
    navigate(`/society/${society._id}`);
  };
  
  const handleJoinButton = async (e) => {
    e.stopPropagation(); // Prevent card click
    
    if (societyForm?._id) {
      navigate(`/${societyForm._id}`);
    } else {
      // Try to fetch form if not already available
      await dispatch(fetchFormBySocietyId(society._id));
      if (form?._id && form.societyId === society._id) {
        navigate(`/${form._id}`);
      } else {
        message.error("Induction form not available for this society.");
      }
    }
  };

  return (
    <div className="relative bg-gray-50 p-4 cursor-pointer" onClick={handleCardClick}>
      {/* Decorative Elements */}
      <div className="absolute top-10 left-5 w-20 h-20 bg-blue-200 rounded-full opacity-30 animate-float"></div>
      <div className="absolute bottom-10 right-5 w-24 h-24 bg-purple-200 rounded-full opacity-30 animate-float delay-2000"></div>
      <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-green-200 rounded-full opacity-30 animate-float delay-1000"></div>

      <div className="relative flex flex-col group h-[26rem] md:h-80 lg:h-96 overflow-hidden rounded-lg w-full max-w-screen-md mx-auto shadow-lg">
        {/* Society picture - centered on desktop */}
        <img
          src={society.picture?.url || "/api/placeholder/400/250"}
          alt={society.name}
          className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-110 mx-auto"
        />

        {/* Mobile Layout (visible on hover) */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Society Name aligned left */}
          <div className="text-left">
            <h3 className="text-white text-xl font-bold mb-2">
              {society.Societyname}
            </h3>
            
            {/* Description (limited to 3 lines) */}
            <div className="line-clamp-3 mb-3">
              <p className="text-gray-200 text-xs">
                {society.description}
              </p>
            </div>
          </div>

          {/* President Section with Title */}
          <div className="flex flex-col items-center mb-3">
            <img
              src={society.presidentDetails?.avatar?.url || "/api/placeholder/80/80"}
              alt={society.presidentDetails?.name}
              className="w-16 h-16 rounded-full border-2 border-white mb-2"
            />
            <div className="text-center">
              <p className="text-white font-semibold text-sm">
                {society.presidentDetails?.name}
              </p>
              <p className="text-gray-300 text-xs italic">
                Lead of {society.Societyname}
              </p>
            </div>
          </div>

          {/* Team Leads Section (visible on mobile) */}
          <div className="mb-3">
            <h4 className="text-white text-sm font-semibold mb-2 text-center">
              Team Leads
            </h4>
            <div className="flex justify-center gap-4 flex-nowrap">
              {fetchedLeads && fetchedLeads.length > 0 ? (
                fetchedLeads.slice(0, 3).map((lead, index) => (
                  <div key={index} className="flex flex-col items-center min-w-0 max-w-[80px]">
                    <img
                      src={lead?.userId?.avatar?.url || "/api/placeholder/40/40"}
                      alt={lead?.userId?.name}
                      className="w-10 h-10 rounded-full mb-1 mx-auto border border-white"
                    />
                    <p className="text-xs text-white truncate text-center px-1 max-w-[80px]">{lead?.userId?.name}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-300 text-center">No leads available</p>
              )}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-4 mb-3">
            {society.social_links && society.social_links.length > 0 ? (
              society.social_links.map((link) => (
                <a
                  key={link._id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-white transition-transform duration-300 transform hover:scale-110 ${
                    link.name === "Facebook"
                      ? "hover:text-blue-500"
                      : link.name === "Twitter"
                      ? "hover:text-blue-400"
                      : link.name === "Linkedin"
                      ? "hover:text-blue-700"
                      : link.name === "Instagram"
                      ? "hover:text-pink-600"
                      : "hover:text-white"
                  }`}
                >
                  <i
                    className={`fab fa-${link.name.toLowerCase()} text-xl`}
                  ></i>
                </a>
              ))
            ) : (
              <p className="text-xs text-gray-300">No social links</p>
            )}
          </div>

          {/* Join Now Button for Mobile */}
          <button
            className="md:hidden w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-300 text-xs shadow-md"
            onClick={handleJoinButton}
          >
            Join Now
          </button>
        </div>

        {/* Desktop Layout (visible on hover) */}
        <div className="hidden md:flex absolute inset-0 bg-black bg-opacity-50 flex-col md:flex-row justify-between p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Left Section */}
          <div className="w-full md:w-1/2">
            <h3 className="text-white text-xl md:text-2xl font-bold mb-2 text-left">
              {society.Societyname}
            </h3>
            <p className="text-gray-300 text-xs md:text-sm mb-4 text-left line-clamp-5">
              {society.description}
            </p>

            {/* Team Leads Section */}
            <div className="w-full text-center mt-4 mb-2">
              <h4 className="text-lg text-white font-semibold mb-2">
                Team Leads
              </h4>
              <div className="flex justify-center gap-6 flex-nowrap">
                {fetchedLeads && fetchedLeads.length > 0 ? (
                  fetchedLeads.slice(0, 3).map((lead, index) => (
                    <div key={index} className="flex flex-col items-center min-w-0 max-w-[100px]">
                      <img
                        src={lead?.userId?.avatar?.url || "/api/placeholder/60/60"}
                        alt={lead?.userId?.name}
                        className="w-14 h-14 rounded-full mb-2 border border-white"
                      />
                      <p className="text-sm text-white truncate text-center px-1 max-w-[100px]">{lead?.userId?.name}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-300">No leads available for this society.</p>
                )}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 justify-center mt-4">
              {society.social_links && society.social_links.length > 0 ? (
                society.social_links.map((link) => (
                  <a
                    key={link._id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-white transition-transform duration-300 transform hover:scale-110 ${
                      link.name === "Facebook"
                        ? "hover:text-blue-500"
                        : link.name === "Twitter"
                        ? "hover:text-blue-400"
                        : link.name === "Linkedin"
                        ? "hover:text-blue-700"
                        : link.name === "Instagram"
                        ? "hover:text-pink-600"
                        : "hover:text-white"
                    }`}
                  >
                    <i
                      className={`fab fa-${link.name.toLowerCase()} text-2xl`}
                    ></i>
                  </a>
                ))
              ) : (
                <p className="text-sm text-gray-300">No social links</p>
              )}
            </div>
          </div>

          {/* Right Section: President */}
          <div className="w-full md:w-1/3 flex flex-col items-center mt-4 md:mt-0">
            <img
              src={society.presidentDetails?.avatar?.url || "/api/placeholder/120/120"}
              alt={society.presidentDetails?.name}
              className="rounded-full mb-2 border-2 border-white w-20 h-20 md:w-32 md:h-32"
            />
            <p className="text-white font-semibold text-sm md:text-base">
              {society.presidentDetails?.name}
            </p>
            <p className="italic text-gray-300 text-xs md:text-sm text-center">
              Lead of {society.Societyname}
            </p>
            <p className="text-gray-300 text-xs md:text-sm italic text-center mt-2">
              "Our vision is to foster a community where knowledge and innovation
              thrive. We believe in empowering individuals to unlock their full
              potential and drive meaningful change."
            </p>
          </div>
        </div>

        {/* Join Button at Bottom (Desktop) */}
        <button
          className="hidden md:block absolute left-1/2 transform -translate-x-1/2 bottom-4 bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-2 rounded-lg transition-all duration-300 group-hover:scale-105 text-xs md:text-sm shadow-md"
          onClick={handleJoinButton}
        >
          Join Now
        </button>
      </div>
    </div>
  );
};

export default SocietyCard;