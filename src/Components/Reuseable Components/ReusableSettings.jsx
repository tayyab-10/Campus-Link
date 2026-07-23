import React, { useState } from "react";
import { useSelector } from "react-redux";
import { SETTINGS_TABS } from "../../Constants/UserConstants";
import ProfileSettings from "./Settings/ProfileSettings";
import SocietySettings from "./Settings/SocietySettings";
import EventSettings from "./Settings/EventSettings";
import UserManagementSettings from "./Settings/UserManagementSettings";
import NotificationSettings from "./Settings/NotificationSettings";
import PrivacySettings from "./Settings/PrivacySettings";

const COMPONENT_MAP = {
  profile: ProfileSettings,
  society: SocietySettings,
  events: EventSettings,
  users: UserManagementSettings,
  notifications: NotificationSettings,
  privacy: PrivacySettings,
};

const ReusableSettings = ({ role }) => {
  const [selectedTab, setSelectedTab] = useState(
    SETTINGS_TABS[role][0]?.id || "profile"
  );
  const { user } = useSelector((state) => state.User);

  const tabs = SETTINGS_TABS[role] || [];
  const ActiveComponent = COMPONENT_MAP[selectedTab];

  return (
    <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg mx-auto mt-5 px-2 md:ml-10 md:mt-5">
      {/* Header */}
      <div className="border-b px-2 sm:px-6 py-4">
        <h2 className="text-lg sm:text-xl font-bold text-gray-700">Settings</h2>
        <p className="text-xs sm:text-sm text-gray-500">
          Manage your account and preferences
        </p>
      </div>
      {/* Tabs Navigation */}
      <div className="flex flex-wrap w-full border-b text-gray-600 text-xs sm:text-sm">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`flex-1 text-center py-2 px-1 sm:py-3 sm:px-2 border-b-2 ${
              selectedTab === tab.id
                ? "border-blue-600 text-blue-600 font-medium"
                : "border-transparent hover:text-blue-600 hover:border-gray-300"
            } transition-all duration-300 whitespace-nowrap`}
          >
            {tab.name}
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="p-2 sm:p-6">
        {ActiveComponent ? <ActiveComponent user={user} /> : <div>No settings available.</div>}
      </div>
    </div>
  );
};

export default ReusableSettings;
