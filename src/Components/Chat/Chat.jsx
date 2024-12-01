// import React, { useState } from "react";

// const Chat = () => {
//   // Dummy data for societies, events, and messages
//   const societies = [
//     { id: 1, name: "Society A", avatar: "🅰️" },
//     { id: 2, name: "Society B", avatar: "🅱️" },
//     { id: 3, name: "Society C", avatar: "🅾️" },
//   ];

//   const events = [
//     { id: 1, name: "Event Announcements", category: "Announcements" },
//     { id: 2, name: "Tasks Announcements", category: "Announcements" },
//     { id: 3, name: "Config 2023", category: "Event Chats" },
//     { id: 4, name: "Main Stage", category: "Event Chats" },
//     { id: 5, name: "Second Stage", category: "Event Chats" },
//   ];

//   const dummyMessages = [
//     { id: 1, user: "Admin", text: "Welcome to the event!", timestamp: "8:14 AM" },
//     { id: 2, user: "Moderator", text: "The seminar will start soon.", timestamp: "8:20 AM" },
//   ];

//   const [currentSociety, setCurrentSociety] = useState(societies[0]);
//   const [currentEvent, setCurrentEvent] = useState(events[0]);
//   const [messages, setMessages] = useState(dummyMessages);

//   return (
//     <div className="flex h-screen bg-gray-100 text-gray-800">
//       {/* Sidebar: Societies */}
//       <div className="w-16 bg-gray-900 text-white flex flex-col items-center py-4 space-y-6">
//         {societies.map((society) => (
//           <button
//             key={society.id}
//             onClick={() => setCurrentSociety(society)}
//             className={`p-4 rounded-full text-2xl ${
//               currentSociety.id === society.id ? "bg-blue-500" : "bg-gray-700"
//             }`}
//           >
//             {society.avatar}
//           </button>
//         ))}
//       </div>

//       {/* Sidebar: Events */}
//       <div className="w-64 bg-white border-r flex flex-col">
//         <h2 className="text-lg font-bold px-6 py-4 border-b">
//           {currentSociety.name} Channels
//         </h2>
//         <div className="overflow-y-auto">
//           {/* Announcements */}
//           <div>
//             <h3 className="text-sm font-semibold text-gray-500 px-6 pt-4 pb-2">
//               Announcements
//             </h3>
//             <ul>
//               {events
//                 .filter((event) => event.category === "Announcements")
//                 .map((event) => (
//                   <li
//                     key={event.id}
//                     onClick={() => setCurrentEvent(event)}
//                     className={`px-6 py-2 cursor-pointer hover:bg-gray-100 ${
//                       currentEvent.id === event.id ? "bg-gray-200 font-bold" : ""
//                     }`}
//                   >
//                     {event.name}
//                   </li>
//                 ))}
//             </ul>
//           </div>
//           {/* Event Chats */}
//           <div>
//             <h3 className="text-sm font-semibold text-gray-500 px-6 pt-4 pb-2">
//               Event Chats
//             </h3>
//             <ul>
//               {events
//                 .filter((event) => event.category === "Event Chats")
//                 .map((event) => (
//                   <li
//                     key={event.id}
//                     onClick={() => setCurrentEvent(event)}
//                     className={`px-6 py-2 cursor-pointer hover:bg-gray-100 ${
//                       currentEvent.id === event.id ? "bg-gray-200 font-bold" : ""
//                     }`}
//                   >
//                     {event.name}
//                   </li>
//                 ))}
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* Main Chat Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Chat Header */}
//         <header className="px-6 py-4 bg-white border-b flex items-center justify-between">
//           <div>
//             <h1 className="text-lg font-bold">{currentEvent.name}</h1>
//             <p className="text-sm text-gray-500">
//               View announcements related to society events here.
//             </p>
//           </div>
//         </header>

//         {/* Messages */}
//         <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
//           {messages.map((msg) => (
//             <div
//               key={msg.id}
//               className={`flex flex-col ${
//                 msg.user === "You" ? "items-end" : "items-start"
//               }`}
//             >
//               <div
//                 className={`p-4 rounded-lg shadow text-sm ${
//                   msg.user === "You"
//                     ? "bg-blue-500 text-white"
//                     : "bg-gray-200 text-gray-800"
//                 }`}
//               >
//                 <span className="font-bold">{msg.user}</span>: {msg.text}
//               </div>
//               <span className="text-xs text-gray-500 mt-1">{msg.timestamp}</span>
//             </div>
//           ))}
//         </div>

//         {/* Input Area */}
//         <div className="px-6 py-4 bg-white border-t flex items-center space-x-4">
//           <input
//             type="text"
//             placeholder="Type your message..."
//             className="flex-1 border border-gray-300 rounded px-4 py-2"
//           />
//           <button className="bg-blue-500 text-white px-6 py-2 rounded">
//             Send
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;
import React, { useEffect, useState } from "react";
import {
  Layout,
  Menu,
  Avatar,
  Badge,
  Input,
  Typography,
  List,
  message,
} from "antd";
import {
  MessageOutlined,
  NotificationOutlined,
  PaperClipOutlined,
  SendOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import Sidebar from "../User/Sidebar";
import { getChannels } from "../../Actions/ChannelActions";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;
const { TextArea } = Input;

const Chatroom = () => {
  const [selectedChannel, setSelectedChannel] = useState({});
  const [fetchedChannels, setFetchedChannels] = useState({});
  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { channels, loading: loadingChannels } = useSelector(
    (state) => state.getChannels
  );
  const { user } = useSelector((state) => state.User);
  const dispatch = useDispatch();
  useEffect(() => {
    if (error) {
      //   message["error"](error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user, error]);

  useEffect(() => {
    if (societies && societies.length > 0) {
      const societyIds = societies.map((society) => society.societyId._id);

      const uncachedSocieties = societyIds.filter((id) => !fetchedChannels[id]);

      if (uncachedSocieties.length > 0) {
        dispatch(getChannels(uncachedSocieties)).then((newChannels) => {
          setFetchedChannels((prev) => ({
            ...prev,
            ...newChannels?.reduce((acc, channel) => {
              acc[channel.societyId] = channel;
              return acc;
            }, {}),
          }));
        });
        setSelectedChannel(channels?.[0]);
        if (selectedChannel) console.log(selectedChannel);
      }
    }
  }, [dispatch, societies]);

  // Sample societies and messages
  //   const societies = [
  //     { name: "Society A", notifications: 5 },
  //     { name: "Society B", notifications: 3 },
  //     { name: "Society C", notifications: 1 },
  //   ];
  console.log(societies);

  const handleSelectedChannel = (channel) => {
   const findChannel = channels.find((chan) => chan._id === channel.key);
    setSelectedChannel(findChannel);
  };

  // const channels = [
  //   {
  //     key: "event-announcements",
  //     name: "Event Announcements",
  //     description: "View announcements related to society events here.",
  //     messages: [
  //       {
  //         id: 1,
  //         user: "XYZ",
  //         text: "The Data Science seminar will be held on 24 November, 2024 in Auditorium.",
  //         timestamp: "8:14 AM",
  //       },
  //     ],
  //   },
  //   {
  //     key: "tasks-announcements",
  //     name: "Tasks Announcements",
  //     description: "View tasks assigned for society members here.",
  //     messages: [],
  //   },
  // ];

  return (
    <Layout style={{ height: "100vh", background: "#f5f5f5" }}>
      {/* Left Sidebar: Channels */}
      <Sider
        width={300}
        theme="light"
        style={{
          borderRight: "1px solid #ddd",
          overflowY: "auto",
          padding: "16px",
        }}
      >
        {/* <Sidebar/> */}
        {loadingChannels ? (
          <p>Loading Channels...</p>
        ) : (
          <Menu
            mode="inline"
            selectedKeys={[selectedChannel]}
            onClick={(item) => handleSelectedChannel(item)} // Key of the menu item
            items={channels?.map((channel) => ({
              key: channel.key || channel._id, // Unique key
              label: channel.channelName, // Display name
              icon: <NotificationOutlined />, // Optional icon
            }))}
          />
        )}
        {/* <Menu.ItemGroup title="Announcements">
            <Menu.Item
              key="event-announcements"
              icon={<NotificationOutlined />}
            >
              Event Announcements
            </Menu.Item>
            <Menu.Item key="tasks-announcements" icon={<MessageOutlined />}>
              Tasks Announcements
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.ItemGroup title="Event Chats">
            <Menu.Item key="main-stage" icon={<TeamOutlined />}>
              Main Stage
            </Menu.Item>
            <Menu.Item key="second-stage" icon={<TeamOutlined />}>
              Second Stage
            </Menu.Item>
          </Menu.ItemGroup> */}
        {/* </Menu> */}
      </Sider>

      {/* Main Content */}
      <Layout>
        <Header
          style={{
            background: "#fff",
            borderBottom: "1px solid #ddd",
            padding: "16px 24px",
          }}
        >
          <h2
            style={{ margin: 0 }}
          >{`Welcome to #${selectedChannel?.channelName?.toLowerCase()}!`}</h2>
          <Text type="secondary">{selectedChannel?.description}</Text>
        </Header>
        <Content
          style={{
            padding: "24px",
            background: "#fff",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Messages Section */}
          <div
            style={{
              flexGrow: 1,
              overflowY: "auto",
              marginBottom: "16px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              background: "#f9f9f9",
            }}
          >
            {selectedChannel?.messages?.length > 0 ? (
              <List
                dataSource={selectedChannel?.messages}
                renderItem={(msg) => (
                  <List.Item>
                    <div>
                      <strong>{msg.user}</strong>
                      <p>{msg.text}</p>
                      <Text type="secondary" style={{ fontSize: "12px" }}>
                        {msg.timestamp}
                      </Text>
                    </div>
                  </List.Item>
                )}
              />
            ) : (
              <p>No messages in this channel yet.</p>
            )}
          </div>

          {/* Message Input */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              alignItems: "center",
              borderTop: "1px solid #ddd",
              paddingTop: "16px",
            }}
          >
            <Input
              prefix={<PaperClipOutlined />}
              placeholder="Type a message..."
              style={{ flex: 1 }}
            />
            <Avatar
              size="large"
              icon={<SendOutlined />}
              style={{ background: "#1890ff", cursor: "pointer" }}
            />
          </div>
        </Content>
      </Layout>

      {/* Right Sidebar: Societies */}
      <Sider
        width={100}
        theme="light"
        style={{
          borderLeft: "1px solid #ddd",
          background: "#fff",
          padding: "16px 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {loading ? (
          <p>Loading societies...</p>
        ) : (
          societies?.map((society, index) => (
            <Badge count={society.notifications} key={index}>
              <Avatar
                size="large"
                style={{
                  background: "#1890ff",
                  marginBottom: "16px",
                  cursor: "pointer",
                }}
                src={society.societyId.picture}
              >
                {society.name}
              </Avatar>
            </Badge>
          ))
        )}
      </Sider>
    </Layout>
  );
};

export default Chatroom;
