// import React, { useEffect, useState } from "react";
// import { Layout, Typography, message } from "antd";
// import { useDispatch, useSelector } from "react-redux";
// import { clearError, getUserSocieties } from "../../Actions/societyactions";
// import { getChannels } from "../../Actions/ChannelActions";
// import { useChatSocket } from "../../Hooks/useChatSocket";
// import ChannelSidebar from "./ChannelSidebar";
// import MessageList from "./MessageList";
// import AttachmentPreview from "./AttachmentPreview";
// import MessageInput from "./MessageInput";
// import SocietySidebar from "./SocietySidebar";
// import { useNavigate } from "react-router-dom";

// const { Header, Sider, Content } = Layout;
// const { Text } = Typography;

// const Chatroom = () => {
//   const [messageText, setMessageText] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [attachments, setAttachments] = useState([]);
//   const { error, loading, societies } = useSelector(
//     (state) => state.GetSocieties
//   );
//   const { channels, loading: loadingChannels } = useSelector(
//     (state) => state.getChannels
//   );
//   const [selectedChannel, setSelectedChannel] = useState({});
//   const [selectedSociety, setSelectedSociety] = useState({});
//   const [fetchedChannels, setFetchedChannels] = useState({});
//   const { user } = useSelector((state) => state.User);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { sendMessage, getMessages, deleteMessage, editMessage } =
//     useChatSocket({
//       selectedChannel,
//       updateMessages: setMessages,
//       messages,
//       userId: user?._id,
//     });

//   useEffect(() => {
//     if (selectedChannel) {
//       getMessages(); // Fetch messages when channel is selected
//     }
//   }, [selectedChannel]);
//   useEffect(() => {
//     if (error) {
//       message.error(error);
//       dispatch(clearError());
//     }
//     if (user) dispatch(getUserSocieties(user._id));
//     if (user && societies) {
//       setSelectedSociety(societies[0]?.societyId);
//     }
//   }, [dispatch, user, error]);
//   // Write a useEffect like below to fetch channels for the selected society

//   useEffect(() => {
//     if (selectedSociety) {
//       console.log("Selected Society:", selectedSociety);
//       console.log("Fetched Channels:", fetchedChannels);
//       // Check if channels for the selected society are already cached
//       if (!fetchedChannels[selectedSociety?._id]) {
//         // Fetch channels if not cached
//         dispatch(getChannels([selectedSociety?._id])).then((newChannels) => {
//           // Cache the fetched channels
//           setFetchedChannels((prev) => ({
//             ...prev,
//             [selectedSociety?._id]: newChannels,
//           }));

//           // Auto-select the first channel in the fetched list
//           setSelectedChannel(newChannels?.[0]);
//         });
//       } else {
//         // If cached, use the cached channels
//         setSelectedChannel(fetchedChannels[selectedSociety._id]?.[0]);
//       }
//     }
//   }, [selectedSociety, dispatch]);

//   const handleSelectedSociety = (society) => {
//     setSelectedSociety(society?.societyId);
//   };

//   const handleSendMessage = async () => {
//     if (!messageText.trim() && attachments.length === 0) {
//       message.error("Cannot send an empty message!");
//       return;
//     }
//     await sendMessage({ text: messageText, attachments });
//     setMessageText("");
//     setAttachments([]);
//   };

//   const handleEditMessage = async (messageId, message) => {
//     console.log("Editing Message:", message);

//     if (!message?.text?.trim() && message?.attachments?.length === 0) {
//       message.error("Cannot send an empty message!");
//       return;
//     }
//     await editMessage(messageId, {
//       text: message.text,
//       attachments: message.attachments,
//     });
//     setMessageText("");
//     setAttachments([]);
//   };

//   const handleDeleteMessage = async (messageId) => {
//     await deleteMessage(messageId);
//   };

//   const handleAttachment = (file) => {
//     setAttachments([...attachments, file]);
//     return false;
//   };

//   const removeAttachment = (file) => {
//     setAttachments(attachments.filter((item) => item.uid !== file.uid));
//   };
//   const handleSelectedChannel = async (channel) => {
//     const findChannel = channels.find((chan) => chan._id === channel.key);
//     setSelectedChannel(findChannel);
//     navigate(`?channelId=${findChannel._id}`, { replace: true });
//   };

//   return (
//     <Layout style={{ height: "100vh", background: "#f5f5f5" }}>
//       {/* Left Sidebar */}
//       <Sider
//         width={300}
//         theme="light"
//         style={{ borderRight: "1px solid #ddd" }}
//       >
//         <ChannelSidebar
//           channels={channels}
//           handleSelectedChannel={handleSelectedChannel}
//           loadingChannels={loadingChannels}
//           user={user}
//           societyId={societies?.[0]?.societyId?._id}
//         />
//       </Sider>

//       {/* Main Content */}
//       <Layout>
//         <Header
//           style={{
//             background: "#fff",
//             borderBottom: "1px solid #ddd",
//             padding: "16px 24px",
//             height: "20%",
//             flexDirection: "column",
//             display: "flex",
//             justifyContent: "flex-end",
//           }}
//         >
//           <h2 className="text-3xl">{`#${
//             selectedChannel?.channelName || "Channel"
//           }`}</h2>
//           <Text type="secondary">{selectedChannel?.description}</Text>
//         </Header>
//         <Content
//           style={{
//             padding: "16px",
//             display: "flex",
//             flexDirection: "column",
//             background: "#fff",
//           }}
//         >
//           {selectedChannel?.isPrivate && user?.role !== "admin" ? (
//             <div
//               style={{
//                 padding: "16px",
//                 display: "flex",
//                 flexDirection: "column",
//                 background: "#fff",
//                 height: "100%",

//               }}
//             >
//               <Text type="secondary">
//                 You are in a private channel. Only admins can send messages
//                 here.
//               </Text>
//               <MessageList
//                 messages={messages}
//                 currentUserId={user._id}
//                 onDeleteMessage={handleDeleteMessage}
//                 onEditMessage={handleEditMessage}
//               />
//             </div>
//           ) : (
//             <div
//               style={{
//                 padding: "16px",
//                 display: "flex",
//                 flexDirection: "column",
//                 background: "#fff",
//                 height: "100%",
//               }}
//             >
//               <MessageList
//                 messages={messages}
//                 currentUserId={user._id}
//                 onDeleteMessage={handleDeleteMessage}
//                 onEditMessage={handleEditMessage}
//               />
//               <AttachmentPreview
//                 attachments={attachments}
//                 removeAttachment={removeAttachment}
//               />
//               <MessageInput
//                 messageText={messageText}
//                 setMessageText={setMessageText}
//                 handleSendMessage={handleSendMessage}
//                 handleAttachment={handleAttachment}
//               />
//             </div>
//           )}
//         </Content>
//       </Layout>

//       {/* Right Sidebar */}
//       <Sider
//         width={180}
//         theme="light"
//         style={{ borderLeft: "1px solid #ddd", background: "#fff" }}
//       >
//         <SocietySidebar
//           societies={societies}
//           loading={loading}
//           selectedSociety={selectedSociety}
//           onSelectSociety={handleSelectedSociety}
//         />
//       </Sider>
//     </Layout>
//   );
// };

// export default Chatroom;

import React, { useEffect, useState } from "react";
import { Layout, Typography, message, Button, Drawer } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import { getChannels } from "../../Actions/ChannelActions";
import { useChatSocket } from "../../Hooks/useChatSocket";
import ChannelSidebar from "./ChannelSidebar";
import MessageList from "./MessageList";
import AttachmentPreview from "./AttachmentPreview";
import MessageInput from "./MessageInput";
import SocietySidebar from "./SocietySidebar";
import { useNavigate } from "react-router-dom";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const Chatroom = () => {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [isChannelDrawerOpen, setChannelDrawerOpen] = useState(false);
  const [isSocietyDrawerOpen, setSocietyDrawerOpen] = useState(false);

  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { channels, loading: loadingChannels } = useSelector(
    (state) => state.getChannels
  );
  const [selectedChannel, setSelectedChannel] = useState({});
  const [selectedSociety, setSelectedSociety] = useState({});
  const [fetchedChannels, setFetchedChannels] = useState({});
  const { user } = useSelector((state) => state.User);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { sendMessage, getMessages, deleteMessage, editMessage } =
    useChatSocket({
      selectedChannel,
      updateMessages: setMessages,
      messages,
      userId: user?._id,
    });

  useEffect(() => {
    if (selectedChannel) {
      getMessages();
    }
  }, [selectedChannel]);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
    if (user && societies) {
      setSelectedSociety(societies[0]?.societyId);
    }
  }, [dispatch, user, error]);

  useEffect(() => {
    if (selectedSociety) {
      if (!fetchedChannels[selectedSociety?._id]) {
        dispatch(getChannels([selectedSociety?._id])).then((newChannels) => {
          setFetchedChannels((prev) => ({
            ...prev,
            [selectedSociety?._id]: newChannels,
          }));
          setSelectedChannel(newChannels?.[0]);
        });
      } else {
        setSelectedChannel(fetchedChannels[selectedSociety._id]?.[0]);
      }
    }
  }, [selectedSociety, dispatch]);

  const handleSelectedSociety = (society) => {
    setSelectedSociety(society?.societyId);
    setSelectedChannel(null);
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() && attachments.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    await sendMessage({ text: messageText, attachments });
    setMessageText("");
    setAttachments([]);
  };

  const handleDeleteMessage = async (messageId) => {
    await deleteMessage(messageId);
  };

  const handleEditMessage = async (messageId, message) => {
    console.log("Editing Message:", message);

    if (!message?.text?.trim() && message?.attachments?.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    await editMessage(messageId, {
      text: message.text,
      attachments: message.attachments,
    });
    setMessageText("");
    setAttachments([]);
  };

  const handleAttachment = (file) => {
    setAttachments([...attachments, file]);
    return false;
  };

  const removeAttachment = (file) => {
    setAttachments(attachments.filter((item) => item.uid !== file.uid));
  };

  const handleSelectedChannel = async (channel) => {
    console.log("Selected Channel:", channel);
    const findChannel = fetchedChannels?.[selectedSociety?._id].find(
      (chan) => chan._id === channel.key
    );
    setSelectedChannel(findChannel);
    navigate(`?channelId=${findChannel?._id}`, { replace: true });
  };

  return (
    <Layout style={{ height: "100vh", background: "#f5f5f5" }}>
      {/* Left Sidebar */}
      <Sider
        width={280}
        breakpoint="lg"
        collapsedWidth="0"
        theme="light"
        style={{ borderLeft: "1px solid #ddd", background: "#fff" }}
        className="hidden lg:block lg:pt-12 py-4
"
      >
        <ChannelSidebar
          channels={fetchedChannels?.[selectedSociety?._id] || []}
          handleSelectedChannel={handleSelectedChannel}
          loadingChannels={loadingChannels}
          user={user}
          societyId={selectedSociety?._id}
        />
      </Sider>
      <Drawer
        title="Channels"
        placement="left"
        onClose={() => setChannelDrawerOpen(false)}
        open={isChannelDrawerOpen}
        className="block lg:hidden"
        width={280}
      >
        <ChannelSidebar
          channels={fetchedChannels?.[selectedSociety?._id] || []}
          handleSelectedChannel={handleSelectedChannel}
          loadingChannels={loadingChannels}
          user={user}
          societyId={selectedSociety?._id}
        />
      </Drawer>

      {/* Main Content */}
      <Layout>
        <Header
          style={{
            background: "#fff",
            borderBottom: "1px solid #ddd",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
          className="lg:pt-40 py-4"
        >
          <Button
            icon={<MenuOutlined />}
            onClick={() => setChannelDrawerOpen(true)}
            className="block lg:hidden"
          />
          <h2 className="sm:text-3xl text-xl text-center">{`#${
            selectedChannel?.channelName || "Channel"
          }`}</h2>
          <Button
            icon={<MenuOutlined />}
            onClick={() => setSocietyDrawerOpen(true)}
            className="block lg:hidden"
          />
        </Header>
        {selectedChannel && (
          <Content
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              background: "#fff",
            }}
          >
            <MessageList
              messages={messages}
              currentUserId={user._id}
              onDeleteMessage={handleDeleteMessage}
              onEditMessage={handleEditMessage}
            />
            {selectedChannel?.isPrivate && user?.role !== "admin" ? (
              <Text type="secondary">
                You are in a private channel. Only admins can send messages
                here.
              </Text>
            ) : (
              <div>
                <AttachmentPreview
                  attachments={attachments}
                  removeAttachment={removeAttachment}
                />
                <MessageInput
                  messageText={messageText}
                  setMessageText={setMessageText}
                  handleSendMessage={handleSendMessage}
                  handleAttachment={handleAttachment}
                />
              </div>
            )}
          </Content>
        )}
      </Layout>

      {/* Right Sidebar */}
      <Sider
        width={180}
        breakpoint="lg"
        collapsedWidth="0"
        theme="light"
        style={{ borderLeft: "1px solid #ddd", background: "#fff" }}
        className="hidden lg:block lg:pt-12 py-4"
      >
        <SocietySidebar
          societies={societies}
          loading={loading}
          selectedSociety={selectedSociety}
          onSelectSociety={handleSelectedSociety}
        />
      </Sider>
      <Drawer
        title="Societies"
        placement="right"
        onClose={() => setSocietyDrawerOpen(false)}
        open={isSocietyDrawerOpen}
        className="block lg:hidden"
        width={180}
      >
        <SocietySidebar
          societies={societies}
          loading={loading}
          selectedSociety={selectedSociety}
          onSelectSociety={handleSelectedSociety}
        />
      </Drawer>
    </Layout>
  );
};

export default Chatroom;
