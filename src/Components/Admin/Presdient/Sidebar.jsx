import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DashboardIcon from "@material-ui/icons/Dashboard";
import { HomeRounded, MessageOutlined } from "@material-ui/icons";
import { FeedOutlined } from "@mui/icons-material";
import ArrowForwardIosIcon from "@material-ui/icons/ArrowForwardIos";
import MenuIcon from "@material-ui/icons/Menu";
import ArrowBackIosIcon from "@material-ui/icons/ArrowBackIos";
import { useSelector } from "react-redux";

const Sidebar = () => {
  const location = useLocation(); // To get the current path
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const {user}=useSelector((state)=>state.User)
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
    <div
  className={`bg-white flex flex-col py-16 w-60 sm:relative fixed top-0 left-0 h-full z-40 transform transition-transform duration-300 ease-in-out ${
    isSidebarOpen ? "translate-x-0" : "-translate-x-full"
  } sm:translate-x-0 shadow-lg`}  // Replaced border with shadow-lg
  style={{ 
    overflowY: 'auto',
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
  }}
>
      {/* Hide scrollbar for Chrome, Safari and Opera */}
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
      
      <div className="no-scrollbar">
        <Link
          to={`/${user.name}/Admin/AdminProfile`}
          className={`no-underline text-base font-light p-8 flex flex-col items-center ${
            location.pathname === "/user/Profile" ? "bg-blue-100" : "text-[rgba(0,0,0,0.493)] hover:text-black"
          } transition-all duration-500 hover:scale-110`}
        >
          <HomeRounded className="text-blue-500 mb-2" />
          <p>My Profile</p>
        </Link>

        <Link
          to={`/${user.name}/Admin/Admindashboard`}
          className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
        >
          <DashboardIcon className="mb-2" />
          <p>Dashboard</p>
        </Link>

        <Link
          to={`/${user.name}/admin/chats`}
          className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
        >
          <MessageOutlined className="mb-2" />
          <p>Society Chats</p>
        </Link>

        <div className="mt-auto">
          <Link
            to={`/${user.name}/admin/AdminSettings`}
            className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
          >
            <span className="mb-2">⚙️</span>
            <p>Settings</p>
          </Link>
        </div>
      </div>
    </div>
       {/* Styled Arrow for smaller devices */}
      {/* Hamburger icon for mobile to open sidebar */}
      {!isSidebarOpen && (
  <div
    className="fixed left-4 top-4 z-50 cursor-pointer sm:hidden"
    onClick={toggleSidebar}
  >
    <div className="transition-all duration-300 hover:bg-blue-50 hover:shadow-lg hover:scale-105">
      <MenuIcon fontSize="large" className="text-blue-700" />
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
