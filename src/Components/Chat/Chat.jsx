import React, { useEffect, useState } from "react";
import { Layout, Typography, message, Button, Drawer, Badge, Avatar } from "antd";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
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
import { MessageOutlined } from "@material-ui/icons";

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
            handleSelectedChannel={handleSelectedChannel}
            loadingChannels={loadingChannels}
            user={user}
            societyId={selectedSociety?._id}
          />
        </Sider>

        {/* Main Chat Area */}
        <Layout className="flex-1 bg-white">
          {/* Channel Header */}
          <Header className="bg-white border-b p-0">
            <div className="flex items-center h-full px-4">
              <div className="flex items-center gap-3">
                <Avatar
                  size="small"
                  src={selectedSociety?.societyId?.picture}
                />
                <div>
                  <h3 className="font-medium m-0">
                    #{selectedChannel?.channelName}
                  </h3>
                  <Text type="secondary" className="text-xs">
                    {selectedChannel?.isPrivate ? "Private" : "Public"} channel
                  </Text>
                </div>
              </div>
            </div>
          </Header>

          {/* Messages Content */}
          <Content className="flex flex-col" style={{ overflow: "hidden" }}>
            <div className="flex-1 overflow-auto p-4">
              {selectedChannel ? (
                <MessageList
                  messages={messages}
                  currentUserId={user._id}
                  onDeleteMessage={handleDeleteMessage}
                  onEditMessage={handleEditMessage}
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

            {/* Message Input */}
            {selectedChannel && (
              <div className="border-t p-4 bg-white">
                {selectedChannel?.isPrivate && user?.role !== "admin" ? (
                  <Text type="secondary" className="block text-center">
                    Private channel - Only admins can send messages
                  </Text>
                ) : (
                  <>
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
                  </>
                )}
              </div>
            )}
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
          handleSelectedChannel={handleSelectedChannel}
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

