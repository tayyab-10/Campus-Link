import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Avatar, Typography, Button, Drawer, List, Divider } from "antd";
import { MenuOutlined, TeamOutlined, CheckCircleOutlined, FormOutlined, MessageOutlined } from "@ant-design/icons";
import Loader from "../Loader/Loader";
import { getUserSocieties } from "../../Actions/societyactions";
import { getUserFormResponse } from "../../Actions/FormResponse";
import { GetUserTasks } from "../../Actions/TaskActions";
import { getUserChannels } from "../../Actions/ChannelActions";
import { getUserConnectedTeams } from "../../Actions/TeamActions";
import Sidebar from "../Admin/Leads/Sidebar";
import { Message } from "@material-ui/icons";
import { AdminSidebarItems, leadSidebarItems, UserSidebarItems } from "../../Constants/UserConstants"
import ReusableSidebar from "../Reuseable Components/ReusableSidebar";
import { HomeRounded, Dashboard, Groups, Settings } from "@mui/icons-material";
const { Title, Text } = Typography;

const Profile = () => {
  const dispatch = useDispatch();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { user, loading } = useSelector((state) => state.User);
  const { societies } = useSelector((state) => state.GetSocieties);
  const { teams } = useSelector((state) => state.CreateTeams);
  const { tasks } = useSelector((state) => state.GetUserTask);
  const { forms } = useSelector((state) => state.GetUserReponses);
  const { channels } = useSelector((state) => state.getChannels);
  const {members: societyMembers,filteredMembers: Leads, error: societyMembersError } = useSelector(
      (state) => state.GetSocietyMembers
    );

  useEffect(() => {
    if (user?._id) {
      dispatch(getUserSocieties(user._id));
      dispatch(getUserConnectedTeams(user._id));
      dispatch(GetUserTasks(user._id));
      dispatch(getUserFormResponse(user._id));
      dispatch(getUserChannels(user._id));
    }
  }, [dispatch, user]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

   const mySocietyMember = societyMembers?.find(soc => soc.userId?._id === user?._id);
  const myRole = mySocietyMember?.role?.toLowerCase() || user?.role?.toLowerCase();
  const rolePrefix = myRole === "vice-president" ? "/vice-president" : "/president";

  const sidebarItems = [
    { label: "My Profile", icon: <HomeRounded className="text-blue-500 mb-2" />, to: `${rolePrefix}/profile` },
    { label: "Dashboard", icon: <Dashboard className="mb-2" />, to: `${rolePrefix}/dashboard` },
    { label: "Societies", icon: <Groups className="mb-2" />, to: "/societies" },
    { label: "Chats", icon: <MessageOutlined className="mb-2" />, to: "/chat" },
    { label: "Settings", icon: <Settings className="mb-2" />, to: `${rolePrefix}/settings` }
  ];

  const getSidebarConfig = (role) => {
    switch (role) {
      case "admin":
      case "vice-president":
        return {
          items: sidebarItems,
          profilePath: `${rolePrefix}/profile`,
          settingsPath: `${rolePrefix}/settings`
        };
      case "lead":
        return {
          items: leadSidebarItems,
          profilePath: "/lead/profile",
          settingsPath: "/lead/settings"
        };
      default:
        return {
          items: UserSidebarItems,
          profilePath: "/Profile",
          settingsPath: "/settings"
        };
    }
  };

  const { items, profilePath, settingsPath } = getSidebarConfig(myRole);

  if (loading || !user) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar for Desktop, Drawer for Mobile */}
      <div className="hidden md:block md:w-64 bg-white shadow-md">
        <ReusableSidebar
          items={items}
          profilePath={profilePath}
          settingsPath={settingsPath}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8">

        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm">
          {/* Profile Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <Avatar
                src={user.avatar?.url || "https://via.placeholder.com/150"}
                size={90}
                className="border-2 border-blue-600 rounded-full"
              />
              <div className="text-center sm:text-left">
                <Title level={4} className="text-gray-900 font-semibold mb-1">{user.name}</Title>
                <Text className="text-gray-600">{user.email}</Text>
                <div className="mt-2">
                  <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Societies Section */}
          <div className="p-6 border-b border-gray-200">
            <Title level={4} className="text-gray-900 font-semibold mb-4 flex items-center">
              <TeamOutlined className="mr-2 text-blue-600" /> Societies
            </Title>
            {societies.length ? (
              <List
                dataSource={societies}
                renderItem={(soc) => (
                  <List.Item className="py-3 px-2 hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex justify-between w-full">
                      <Text strong className="text-gray-800">
                        {soc.societyId?.Societyname || soc.societyName || "Unnamed Society"}
                      </Text>
                      <Text className="text-gray-600 text-sm">Role: {soc.role || "Member"}</Text>
                    </div>
                  </List.Item>
                )}
              />
            ) : (
              <Text className="text-gray-500">Not part of any society.</Text>
            )}
          </div>

          {/* Teams Section */}
          <div className="p-6 border-b border-gray-200">
            <Title level={4} className="text-gray-900 font-semibold mb-4 flex items-center">
              <TeamOutlined className="mr-2 text-blue-600" /> Teams
            </Title>
            {teams.length ? (
              <List
                dataSource={teams}
                renderItem={(team) => (
                  <List.Item className="py-3 px-2 hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex justify-between w-full">
                      <Text strong className="text-gray-800">{team.name || team.teamName || "Unnamed Team"}</Text>
                      <Text className="text-gray-600 text-sm">
                        Society: {team.societyId?.Societyname || team.societyName || "Unknown Society"}
                      </Text>
                    </div>
                  </List.Item>
                )}
              />
            ) : (
              <Text className="text-gray-500">No teams joined yet.</Text>
            )}
          </div>

          {/* Tasks Section */}
<div className="p-6 border-b border-gray-200">
  <Title level={4} className="text-gray-900 font-semibold mb-4 flex items-center">
    <CheckCircleOutlined className="mr-2 text-blue-600" /> Tasks Assigned
  </Title>

  {tasks?.filter((task) => task.status !== 'completed').length > 0 ? (
    <List
      dataSource={tasks.filter((task) => task.status !== 'completed')}
      renderItem={(task) => (
        <List.Item className="py-3 px-2 hover:bg-gray-50 transition-colors duration-200">
          <Text className="text-gray-800">
            {task.title}
            <span className="ml-2 text-sm text-gray-500">({task.status})</span>
          </Text>
        </List.Item>
      )}
    />
  ) : (
    <Text className="text-gray-500">No pending tasks.</Text>
  )}
</div>


          {/* Forms Section */}
          <div className="p-6 border-b border-gray-200">
            <Title level={4} className="text-gray-900 font-semibold mb-4 flex items-center">
              <FormOutlined className="mr-2 text-blue-600" /> Form Responses
            </Title>
            {forms.length ? (
              <List
                dataSource={forms}
                renderItem={(form) => (
                  <List.Item className="py-3 px-4 hover:bg-gray-50 transition-colors duration-200 flex flex-col sm:flex-row sm:justify-between sm:items-center">
                    <div className="text-gray-800 font-medium">
                      Society: {form.formId?.societyName || "Unknown Society"}
                    </div>
                    <div className="text-gray-600 text-sm mt-1 sm:mt-0">
                      Form ID: {form.formId?._id || "N/A"}
                    </div>
                    <div className="text-blue-600 text-sm font-semibold mt-1 sm:mt-0">
                      Status: {form.status || "Pending"}
                    </div>
                  </List.Item>
                )}
              />
            ) : (
              <Text className="text-gray-500">No forms submitted.</Text>
            )}
          </div>

          {/* Channels Section */}
          <div className="p-6">
            <Title level={4} className="text-gray-900 font-semibold mb-4 flex items-center">
              <Message Outline className="mr-2 text-blue-600" /> Channels
            </Title>
            {channels.length ? (
              <List
                dataSource={channels}
                renderItem={(channel) => (
                  <List.Item className="py-3 px-2 hover:bg-gray-50 transition-colors duration-200">
                    <Text className="text-gray-800">
                      {channel.name || channel.channelName || "Unnamed Channel"}
                      <span className="ml-2 text-sm text-gray-600">({channel.memberType})</span>
                    </Text>
                  </List.Item>
                )}
              />
            ) : (
              <Text className="text-gray-500">Not part of any channels.</Text>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;