import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DashboardIcon from "@material-ui/icons/Dashboard";
import { HomeRounded, MessageOutlined } from "@material-ui/icons";
import { FeedOutlined } from "@mui/icons-material";
import ArrowForwardIosIcon from "@material-ui/icons/ArrowForwardIos";
import ArrowBackIosIcon from "@material-ui/icons/ArrowBackIos";
import { useSelector } from "react-redux";

const Sidebar = () => {
  const location = useLocation(); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const {user}=useSelector((state)=>state.User)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
    <div   className={`bg-white flex flex-col py-16 w-60 sm:relative fixed top-0 left-0 h-auto z-40 transform transition-transform duration-300 ease-in-out sm:overflow-y-hidden 
      ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0`}
      >
      <Link
        to={`/${user?.name}/user/Profile`}
        className={`no-underline text-base font-light p-8 flex flex-col items-center ${
          location.pathname === "/user/Profile" ? "bg-blue-100" : "text-[rgba(0,0,0,0.493)] hover:text-black"
        } transition-all duration-500 hover:scale-110`}
      >
        <HomeRounded className="text-blue-500 mb-2" />
        <p>My Profile</p>
      </Link>

      <Link
        to={`/${user?.name}/user/dashboard`}
        className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
      >
        <DashboardIcon className="mb-2" />
        <p>Dashboard</p>
      </Link>

      <Link
        to={`/${user.name}/user/Societies`}
        className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
      >
        <MessageOutlined className="mb-2" />
        <p>Societies</p>
      </Link>
      <Link
        to={`/${user.name}/user/chats`}
        className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
      >
        <MessageOutlined className="mb-2" />
        <p>Chats</p>
      </Link>

      <div className="mt-auto">
        <Link
          to={`/${user.name}/user/Settings`}
          className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
        >
          <span className="mb-2">⚙️</span>
          <p>Settings</p>
        </Link>
      </div>
    </div>
       {/* Styled Arrow for smaller devices */}
       {!isSidebarOpen && (
        <div
        className="fixed left-0 top-1/2 transform -translate-y-1/2 z-50 cursor-pointer sm:hidden"
        onClick={toggleSidebar}
      >
        <div
          className="w-10 h-10 bg-white rounded-full flex justify-center items-center shadow-lg transition-transform duration-300 hover:translate-x-1"
        >
          <ArrowForwardIosIcon fontSize="medium" className="text-blue-700" />
        </div>
      </div>
      
      )}

      {/* Close icon (inside sidebar) */}
      {isSidebarOpen && (
        <div
          className="fixed left-60 top-1/2 transform -translate-y-1/2 z-50 cursor-pointer sm:hidden"
          onClick={toggleSidebar}
        >
          <div className="w-10 h-10 bg-white rounded-full flex justify-center items-center shadow-lg transition-transform duration-300 hover:translate-x-1">
            <ArrowBackIosIcon fontSize="medium" className="text-blue-700" />
          </div>
        </div>
      )}

      {/* Overlay for small screen to close sidebar when clicked outside */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 sm:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
      </>
  );
};

export default Sidebar;
