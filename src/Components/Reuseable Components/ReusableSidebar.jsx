import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import MenuIcon from "@material-ui/icons/Menu";

/**
 * ReusableSidebar
 * @param {Array} items - Array of sidebar items: { label, icon, to }
 * @param {string} settingsPath - Path for the settings link
 * @param {string} profilePath - Path for the profile link
 * @param {string} sidebarRole - Role string for className or logic (optional)
 * @param {string} [userName] - Optional user name override
 */
const ReusableSidebar = ({ items = [], settingsPath, profilePath, sidebarRole = '', userName }) => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useSelector((state) => state.User);
  const toggleSidebar = () => setIsSidebarOpen((open) => !open);
  const name = userName || user?.name || 'user';

  return (
    <>
      <div
        className={`bg-white flex flex-col py-16 w-60 sm:relative fixed top-0 left-0 h-full z-40 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0 shadow-lg`}
        style={{ overflowY: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Hide scrollbar for Chrome, Safari and Opera */}
        <style dangerouslySetInnerHTML={{ __html: `
          .no-scrollbar::-webkit-scrollbar { display: none; }
        ` }} />
        <div className="no-scrollbar">
          {/* Profile Link */}
          {profilePath && (
            <Link
              to={profilePath.replace(':user', name)}
              className={`no-underline text-base font-light p-8 flex flex-col items-center ${
                location.pathname === profilePath.replace(':user', name) ? "bg-blue-100" : "text-[rgba(0,0,0,0.493)] hover:text-black"
              } transition-all duration-500 hover:scale-110`}
            >
              {items[0]?.icon}
              <p>{items[0]?.label || 'My Profile'}</p>
            </Link>
          )}

          {/* Main Items */}
          {items.slice(1, -1).map((item, idx) => (
            <Link
              key={item.to}
              to={item.to.replace(':user', name)}
              className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
            >
              {item.icon}
              <p>{item.label}</p>
            </Link>
          ))}

          {/* Settings Link */}
          <div className="mt-auto">
            {settingsPath && (
              <Link
                to={settingsPath.replace(':user', name)}
                className="no-underline text-[rgba(0,0,0,0.493)] font-light text-base p-8 flex flex-col items-center transition-all duration-500 hover:text-black hover:scale-110"
              >
                <span className="mb-2">⚙️</span>
                <p>Settings</p>
              </Link>
            )}
          </div>
        </div>
      </div>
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

export default ReusableSidebar;
