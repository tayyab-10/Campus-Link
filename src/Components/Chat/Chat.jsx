import React, { useEffect, useState } from "react";
import {
  Layout,
  Typography,
  message,
  Button,
  Drawer,
  Modal,
  Badge,
  Avatar,
} from "antd";
import { MenuOutlined, CloseOutlined, LockOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import { getChannels } from "../../Actions/ChannelActions";
import { useChatSocket } from "../../Hooks/useChatSocket";
import ChannelSidebar from "./ChannelSidebar";
import SocietySidebar from "./SocietySidebar";
import { useNavigate } from "react-router-dom";
import { MessageOutlined } from "@material-ui/icons";
import UltimateChat from "./MessageInput";
import {
  joinChannel,
  sendChannelJoinRequest,
} from "../../Actions/ChannelMemberActions";
import {
  getSelectedSociety,
  setSelectedSociety,
} from "../../Utils/societyStorage";
import { get } from "react-hook-form";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const Chatroom = () => {
  const [messages, setMessages] = useState([]);
  const [isChannelDrawerOpen, setChannelDrawerOpen] = useState(false);
  const [isSocietyDrawerOpen, setSocietyDrawerOpen] = useState(false);

  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { channels, loading: loadingChannels } = useSelector(
    (state) => state.getChannels
  );
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [selectedSociety, setSelectedSociety] = useState(
    societies?.[0]?.societyId || null
  );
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

  // Fetch societies
  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [user]);

  useEffect(() => {
    const societyId = getSelectedSociety();
    setSelectedSociety(societyId);
  }, []); // Empty dependency array means this runs once on mount

  // Fetch channels for selected society
  useEffect(() => {
    if (selectedSociety && selectedSociety._id) {
      console.log("Fetching channels for society:", selectedSociety);
      // console.log("Fetching channels for society:", selectedSociety.societyId.Societyname);
      // if (!fetchedChannels[selectedSociety._id]) {
      dispatch(getChannels([selectedSociety._id])).then((newChannels) => {
        setFetchedChannels((prev) => ({
          ...prev,
          [selectedSociety._id]: newChannels,
        }));
        setSelectedChannel(newChannels?.[0]);
      });
      // } else {
      //   setSelectedChannel(fetchedChannels[selectedSociety._id]?.[0]);
      // }
    }
  }, [selectedSociety?._id]);

  // Fetch messages when channel changes
  useEffect(() => {
    if (selectedChannel) {
      getMessages();
    }
  }, [selectedChannel]);

  const handleSelectedSociety = (society) => {
    setSelectedSociety(society.societyId);
    setSelectedChannel(null);
  };

  const handleSendMessage = async (formData) => {
    try {
      if (!selectedChannel?.members?.includes(user._id)) {
        message.error("You must join the channel to send messages");
        return;
      }
      await sendMessage(formData);
    } catch (error) {
      console.error("Failed to send message:", error);
      message.error(error.response?.data?.message || "Failed to send message");
    }
  };

  const handleDeleteMessage = async (messageId) => {
    await deleteMessage(messageId);
  };

  const handleEditMessage = async (messageId, updates) => {
    if (!updates.text?.trim() && updates.attachments?.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    await editMessage(messageId, updates);
  };

  const handleReact = async (messageId, emoji) => {
    try {
      await sendMessage({ messageId, emoji, type: "reaction" });
    } catch (error) {
      console.error("Reaction error:", error);
      message.error("Failed to add reaction");
    }
  };

  const handleChannelSelect = async (channel, isMember) => {
    if (isMember) {
      setSelectedChannel(channel);
      navigate(`?channelId=${channel._id}`, { replace: true });
      return;
    }

    Modal.confirm({
      title: channel.isPrivate
        ? "Request to Join Private Channel"
        : "Join Channel",
      content: channel.isPrivate
        ? `You need admin approval to join ${channel.channelName}`
        : `Are you sure you want to join ${channel.channelName}?`,
      okText: channel.isPrivate ? "Send Request" : "Join",
      onOk: async () => {
        try {
          if (channel.isPrivate) {
            await dispatch(sendChannelJoinRequest(channel._id, user._id));
            message.success("Join request sent to channel admins");
          } else {
            await dispatch(joinChannel(channel._id, user._id));
            setSelectedChannel(channel);
            navigate(`?channelId=${channel._id}`, { replace: true });
            message.success(`Joined ${channel.channelName}`);
          }
        } catch (error) {
          message.error(
            error.response?.data?.message || "Failed to process request"
          );
        }
      },
    });
  };

  const renderChatContent = () => {
    if (!selectedChannel) {
      return (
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
      );
    }

    const isMember = selectedChannel.members?.includes(user._id);

    if (!isMember) {
      return (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <LockOutlined style={{ fontSize: "48px", color: "#ff4d4f" }} />
            <h3 className="text-lg font-medium mt-4">
              {selectedChannel.isPrivate
                ? "You must be approved to participate in this private channel"
                : "You must join this channel to participate"}
            </h3>
            <Button
              type="primary"
              onClick={() => handleChannelSelect(selectedChannel, false)}
              className="mt-4"
            >
              {selectedChannel.isPrivate ? "Request to Join" : "Join Channel"}
            </Button>
          </div>
        </div>
      );
    }

    return (
      <UltimateChat
        messages={messages}
        currentUser={user}
        onSend={handleSendMessage}
        onEdit={handleEditMessage}
        onDelete={handleDeleteMessage}
        onReact={handleReact}
        loading={false}
        hasMore={false}
        loadMore={() => {}}
        channelId={selectedChannel?._id}
      />
    );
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
            onChannelSelect={handleChannelSelect}
            loadingChannels={loadingChannels}
            user={user}
            societyId={selectedSociety?._id}
            userSocieties={societies}
          />
        </Sider>

        {/* Main Chat Area */}
        <Layout className="flex-1 bg-white">
          {/* Channel Header */}
          <Header className="bg-white border-b p-0">
            <div className="flex items-center h-full px-4">
              <div className="flex items-center gap-3">
                <Avatar size="small" src={selectedSociety?.picture?.url} />
                <div>
                  <h3 className="font-medium mt-10">
                    #{selectedChannel?.channelName}
                    {selectedChannel?.isPrivate && (
                      <LockOutlined
                        style={{ marginLeft: 8, color: "#ff4d4f" }}
                      />
                    )}
                  </h3>
                  <Text type="secondary" className="text-xs">
                    {selectedChannel?.isPrivate ? "Private" : "Public"} channel
                    {selectedChannel?.members?.includes(user._id) &&
                      " • Joined"}
                  </Text>
                </div>
              </div>
            </div>
          </Header>

          {/* Messages Content */}
          <Content className="flex flex-col" style={{ overflow: "hidden" }}>
            {renderChatContent()}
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
          onChannelSelect={handleChannelSelect}
          loadingChannels={loadingChannels}
          user={user}
          societyId={selectedSociety?._id}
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
