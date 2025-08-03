import React, { useEffect, useState } from "react";
import dummyimg from "../../Assets/Images/Profile.jpg";
// import FormComponent from "./FormComponent";
import { useNavigate } from "react-router-dom";
import { fetchFormBySocietyId } from "../../Actions/formActions";
import { useDispatch, useSelector } from "react-redux";

const SocietyCard = ({ society,fetchedLeads}) => {
   const navigate=useNavigate();
   const dispatch=useDispatch();
   const {form}=useSelector((state)=>state.GetForm)

    useEffect(() => {
      
       dispatch(fetchFormBySocietyId(society?._id));
     }, [dispatch, society?._id]);
   
  const handlejoinButton = () => {
    // console.log("The Form ID is ", formId)

    navigate(`/forms/${form?._id}/${society?._id}`)
  };

  return (
    <div class="relative bg-gray-50">
  {/* <!-- Decorative Elements --> */}
  <div className="absolute top-10 left-5 w-20 h-20 bg-blue-200 rounded-full opacity-30 animate-float"></div>
      <div className="absolute bottom-10 right-5 w-24 h-24 bg-purple-200 rounded-full opacity-30 animate-float delay-2000"></div>
      <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-green-200 rounded-full opacity-30 animate-float delay-1000"></div>

    <div
  className="relative flex mb-10 flex-col group h-96 md:h-80 lg:h-96 overflow-hidden rounded-lg w-full md:w-11/12 lg:w-11/12 xl:w-9/12 2xl:w-8/12 max-w-screen-lg mx-auto"
>

      {/* Society picture */}
      <img
        src={society.picture}
        alt={society.name}
        className="w-full h-auto object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col md:flex-row justify-between p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Left Section */}
        <div className="w-full md:w-1/2">
        <h3 className="text-white text-xl md:text-2xl font-bold mb-2">
            {society.name}
          </h3>
          <p className="text-gray-300 text-xs md:text-sm mb-4">
            {society.description}
          </p>

          {/* Team Leads Section */}
          <div className="hidden sm:block w-full text-center mt-4 mr-36 mb-2">
            <h4 className="text-lg text-white font-semibold mb-2">
              Team Leads
            </h4>
            <div className="flex flex-wrap justify-center gap-4">
  {fetchedLeads.length > 0 ? (
    fetchedLeads.map((lead, index) => (
      <div key={index} className="text-center">
        <img
          src={lead?.userId?.avatar?.url}
          alt={lead?.userId?.name}
          className="w-14 h-14 rounded-full mb-2"
        />
        <p className="text-sm text-white">{lead?.userId?.name}</p>
      </div>
    ))
  ) : (
    <p className="text-sm text-gray-300">No leads available for this society.</p>
  )}
</div>

          </div>

          {/* Social Links */}
          <div className="flex space-x-4 ml-5 mt-4">
            {society.social_links &&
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
              ))}
          </div>
        </div>

        {/* Right Section: Founder */}
        <div className="w-full md:w-1/3 flex flex-col items-center mt-4 md:mt-0">
          <img
            src={society.founder?.avatar?.url}
            alt={society.founder?.name}
            className="rounded-full sm:rounded-md mb-2 border-2 border-white w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32"
          
          />
         <p className="text-white font-semibold text-sm md:text-base">
         {society.founder?.name}
          </p>
          <p className="italic text-gray-300 text-xs md:text-sm text-center">
            {`Lead of ${society.name}`}
          </p>
          <p className="text-gray-300 hidden sm:block text-xs md:text-sm italic text-center mt-2">
            "Our vision is to foster a community where knowledge and innovation
            thrive. We believe in empowering individuals to unlock their full
            potential and drive meaningful change."
          </p>
          {/* Social Links */}
          <div className="flex space-x-4 ml-5 mt-4">
            {society.social_links &&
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
              ))}
          </div>
        </div>
      </div>

      {/* Join Button at Bottom */}
      <button
        className="absolute left-1/2 transform -translate-x-1/2 bottom-4 bg-blue-600 text-white px-4 md:px-6 py-2 rounded-lg transition-transform duration-300 group-hover:scale-105 text-xs md:text-sm"
        onClick={handlejoinButton}
      >
        Join Now
      </button>
    </div>
    </div>
  );
};

export default SocietyCard;
