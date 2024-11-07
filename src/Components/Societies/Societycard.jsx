import React, { useState } from "react";
import img from "../../Assets/Images/ProfilePic.jpg";
import dummyimg from "../../Assets/Images/Profile.jpg";
import FormComponent from "./FormComponent";

const SocietyCard = ({ society }) => {
  const [showForm, setShowForm] = useState(false);
  const [formId, setFormId] = useState(null);
  // Hardcoded team leads data (replace with actual data from the database in the future)
  const hardcodedTeamLeads = [
    { name: "John Doe", image: dummyimg },
    { name: "Jane Smith", image: dummyimg },
    { name: "Emily Johnson", image: dummyimg },
    { name: "Michael Brown", image: dummyimg },
  ];

  const handlejoinButton = () => {
    setShowForm(true);
  };

  return (
    <div
      className="relative flex mb-10 flex-col group h-64 md:h-80 lg:h-96 overflow-hidden rounded-lg"
      style={{ width: "70rem" }}
    >
      {/* Society picture */}
      <img
        src={society.picture}
        alt={society.name}
        className="w-full h-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-black bg-opacity-50 flex justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Left Section */}
        <div className="w-1/2">
          <h3 className="text-white text-3xl font-bold mb-2">{society.name}</h3>
          <p className="text-gray-300 text-sm mb-4">{society.description}</p>

          {/* Team Leads Section */}
          <div className="text-center mt-4 mr-36">
            <h4 className="text-lg text-white font-semibold mb-2">
              Team Leads
            </h4>
            <div className="flex flex-wrap justify-center gap-4">
              {hardcodedTeamLeads.map((lead, index) => (
                <div key={index} className="text-center">
                  <img
                    src={lead.image}
                    alt={lead.name}
                    className="w-16 h-16 rounded-full mb-2"
                  />
                  <p className="text-sm text-white">{lead.name}</p>
                </div>
              ))}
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
        <div className="w-1/3 flex flex-col items-center">
          <img
            src={img}
            alt={society.founder?.name}
            className="rounded-md mb-2 border-2 border-white"
            style={{ width: "150px", height: "150px" }}
          />
          <p className="text-white font-semibold">Muhammad Tayyab</p>
          <p className="italic text-gray-300 text-sm">{`Lead of ${society.name}`}</p>
          <p className="text-gray-300 text-sm italic">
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
        className="absolute left-1/2 transform -translate-x-1/2 bottom-4 bg-blue-600 text-white px-6 py-2 rounded-lg transition-transform duration-300 group-hover:scale-105"
        onClick={handlejoinButton}
      >
        Join Now
      </button>
<<<<<<< HEAD
=======
      {/* Conditionally render InductionForm */}
      {showForm && <FormComponent formid={formId ? formId : null} />}
>>>>>>> b4834197bce38b355ed919163239d34d6d50cd19
    </div>
  );
};

export default SocietyCard;
