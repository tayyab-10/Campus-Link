import React, { useEffect, useState } from "react";
import { Layout, Typography, message, Button, Drawer, Avatar } from "antd";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import { getChannels } from "../../Actions/ChannelActions";
import { useChatSocket } from "../../Hooks/useChatSocket";
import ChannelSidebar from "./ChannelSidebar";
import UltimateChat from "./MessageInput";
import SocietySidebar from "./SocietySidebar";
import { useNavigate } from "react-router-dom";
import { MessageOutlined } from "@material-ui/icons";
import { getUserStatusInSociety } from "../../Actions/MemberAction";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;
const Chatroom = () => {
  const [messages, setMessages] = useState([]);
  const [isChannelDrawerOpen, setChannelDrawerOpen] = useState(false);
  const [isSocietyDrawerOpen, setSocietyDrawerOpen] = useState(false);

  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { loading: loadingChannels } = useSelector(
    (state) => state.getChannels
  );
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [selectedSociety, setSelectedSociety] = useState({});
  const [fetchedChannels, setFetchedChannels] = useState({});
  const { user } = useSelector((state) => state.User);
  const { status } = useSelector((state) => state.GetUserStatusInSociety);
  const dispatch = useDispatch();
  const navigate = useNavigate();

 const { sendMessage, getMessages, deleteMessage, editMessage } = useChatSocket({
  selectedChannel,
  updateMessages: setMessages,
  messages,
  userId: user?._id,
});

    useEffect(() => {
  return () => {
    // Clean up messages when component unmounts
    setMessages([]);
  };
}, []);

  useEffect(() => {
  if (selectedChannel && selectedChannel._id) {
    console.log("getMessages called for channel:", selectedChannel);
    getMessages();
  }
}, [selectedChannel?._id, getMessages]); // Only depend on channel ID and getMessages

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
      dispatch(getUserStatusInSociety(societies[0]?.societyId, user._id));
    }
  }, [dispatch, user, error]);

  console.log("The user status in the society is ", status);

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


  // UltimateChat expects onSend(formData), onEdit(messageId, {text}), onDelete(messageId)
  const handleSendMessage = async (formData) => {
     if (status === "pending" || (status === "interview" && status !== "")) {
       // Restrict pending/interview users to only Interview Guidance channel
       const isInterviewGuidance = selectedChannel?.channelName === "Interview Guidance";
       if (!isInterviewGuidance) {
         message.warning("You can only send messages in the Interview Guidance channel.");
         return;
       }
     }
    // Ensure formData is a real FormData instance
    if (!(formData instanceof FormData)) {
      // Try to convert if it's a plain object
      const fd = new FormData();
      if (formData.text) fd.append("text", formData.text);
      if (formData.attachments && Array.isArray(formData.attachments)) {
        formData.attachments.forEach((file) => fd.append("attachments", file));
      }
      formData = fd;
    }
    const text = formData.get("text") || "";
    const attachments = formData.getAll("attachments");
    if (!text.trim() && attachments.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    await sendMessage(formData);
  
  };

  const handleDeleteMessage = async (messageId) => {
    await deleteMessage(messageId);
  };

  const handleEditMessage = async (messageId, { text }) => {
    if (!text?.trim()) {
      message.error("Cannot send an empty message!");
      return;
    }
    await editMessage(messageId, { text });
  };

  const handleSelectedChannel = async (channel, isMember) => {
  // For announcement channels, always allow selection regardless of membership
  const isAnnouncement = 
    channel.channelType?.toLowerCase().includes("announcements") ||
    channel.channelName?.toLowerCase().includes("announcements");
  
  // If it's an announcement channel, bypass the normal channel lookup
  if (isAnnouncement) {
    console.log("Setting announcement channel:", channel);
    setSelectedChannel(channel);
    navigate(`?channelId=${channel._id}`, { replace: true });
    return;
  }
  
  // Normal channel selection logic for other channels
  let channelId = channel?._id || channel?.key;
  let findChannel = null;
  
  if (channelId) {
    findChannel = fetchedChannels?.[selectedSociety?._id]?.find(
      (chan) => chan._id === channelId
    );
  }
  
  if (!findChannel && channel?._id) {
    console.log("Fallback: using passed channel object for selection:", channel);
    findChannel = channel;
  }
  
  if (!findChannel) {
    console.log("No channel found for selection:", channelId, channel);
    return;
  }
  
  console.log("Setting selectedChannel:", findChannel);
  setSelectedChannel({ ...findChannel });
  navigate(`?channelId=${findChannel._id}`, { replace: true });
};

   return (
    <Layout className="h-screen bg-gray-50">
      {/* Mobile Header (Top Bar) */}
      <Header className="lg:hidden flex items-center justify-between bg-white px-4 border-b">
        <Button
          icon={<MenuOutlined />}
          onClick={() => setChannelDrawerOpen(true)}
          type="text"
        />
        <h2 className="text-lg font-semibold">
          {selectedChannel?.channelName || "Select a channel"}
        </h2>
        <Button
          icon={<MenuOutlined />}
          onClick={() => setSocietyDrawerOpen(true)}
          type="text"
        />
      </Header>

      {/* Desktop Layout */}
      <Layout className="flex-row h-full">
        {/* Left Sidebar (Channels) - Desktop */}
        <Sider
          width={280}
          className="hidden lg:block bg-white border-r"
          theme="light"
        >
          <div className="p-4 border-b">
            <h3 className="font-semibold text-lg">Channels</h3>
          </div>
          <ChannelSidebar
            channels={fetchedChannels?.[selectedSociety?._id] || []}
            onChannelSelect={handleSelectedChannel}
            loadingChannels={loadingChannels}
            user={user}
            societyId={selectedSociety?._id}
            userSocieties={societies}
            userStatus={status}
          />
        </Sider>
        

        {/* Main Chat Area */}
        <Layout className="flex-1 bg-white">
          {/* Channel Header - Simple & Professional */}
          <Header className="bg-white border-b px-6 flex items-center h-16">
            <Avatar
              size={40}
              src={selectedSociety?.picture?.url}
              className="border border-gray-200 mr-4"
            />
            <div className="flex flex-col justify-center min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-lg font-semibold text-gray-900 truncate">#{selectedChannel?.channelName || 'Select a channel'}</span>
                {selectedChannel?.isPrivate ? (
                  <span className="ml-2 px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-xs font-medium border border-gray-200">Private</span>
                ) : (
                  <span className="ml-2 px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-xs font-medium border border-gray-200">Public</span>
                )}
              </div>
              <Text type="secondary" className="text-xs truncate mt-0.5">
                {selectedChannel?.description || 'No channel description'}
              </Text>
            </div>
          </Header>

          {/* Messages Content */}
          <Content className="flex flex-col" style={{ overflow: "hidden" }}>
            <div className="flex-1 overflow-auto p-4">
              {selectedChannel && selectedChannel._id ? (
                <UltimateChat
                  messages={messages}
                  currentUser={user}
                  onSend={handleSendMessage}
                  onEdit={handleEditMessage}
                  onDelete={handleDeleteMessage}
                  onReact={() => {}}
                  loading={loadingChannels}
                />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <Avatar
                      size={64}
                      icon={<MessageOutlined />}
                      className="mb-4 bg-gray-100"
                    />
                    <h3 className="text-lg font-medium">
                      Select a channel to start chatting
                    </h3>
                  </div>
                </div>
              )}
            </div>

            {/* Message Input handled by UltimateChat */}
          </Content>
        </Layout>

        {/* Right Sidebar (Societies) - Desktop */}
        <Sider
          width={220}
          className="hidden lg:block bg-white border-l"
          theme="light"
        >
          <SocietySidebar
            societies={societies}
            loading={loading}
            selectedSociety={selectedSociety}
            onSelectSociety={handleSelectedSociety}
          />
        </Sider>
      </Layout>

      {/* Mobile Drawers */}
      <Drawer
        title="Channels"
        placement="left"
        onClose={() => setChannelDrawerOpen(false)}
        open={isChannelDrawerOpen}
        className="lg:hidden"
        width={280}
        closeIcon={<CloseOutlined />}
      >
        <ChannelSidebar
          channels={fetchedChannels?.[selectedSociety?._id] || []}
          onChannelSelect={handleSelectedChannel}
          loadingChannels={loadingChannels}
          user={user}
          societyId={selectedSociety?._id}
          userSocieties={societies}
        />
      </Drawer>

      <Drawer
        title="Societies"
        placement="right"
        onClose={() => setSocietyDrawerOpen(false)}
        open={isSocietyDrawerOpen}
        className="lg:hidden"
        width={220}
        closeIcon={<CloseOutlined />}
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

