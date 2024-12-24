import React, { useEffect, useState } from "react";
import { Layout, Typography, message } from "antd";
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
  const { error, loading, societies } = useSelector(
    (state) => state.GetSocieties
  );
  const { channels, loading: loadingChannels } = useSelector(
    (state) => state.getChannels
  );
  const [selectedChannel, setSelectedChannel] = useState({});
  const [fetchedChannels, setFetchedChannels] = useState({});
  const { user } = useSelector((state) => state.User);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { sendMessage, getMessages, deleteMessage, editMessage } =
    useChatSocket({
      selectedChannel,
      updateMessages: setMessages,
      messages,
    });

  useEffect(() => {
    if (selectedChannel) {
      getMessages(); // Fetch messages when channel is selected
    }
  }, [selectedChannel]);
  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (user) dispatch(getUserSocieties(user._id));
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
      }
    }
  }, [dispatch, societies]);
  const handleSendMessage = async () => {
    if (!messageText.trim() && attachments.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    await sendMessage({ text: messageText, attachments });
    setMessageText("");
    setAttachments([]);
  };

  const handleEditMessage = async (messageId,message) => {
    console.log("Editing Message:", message);

    if (!message?.text?.trim() && message?.attachments?.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    await editMessage(messageId,{ text: message.text, attachments: message.attachments });
    setMessageText("");
    setAttachments([]);
  };

  const handleDeleteMessage = async (messageId) => {
    await deleteMessage(messageId);
  };

  const handleAttachment = (file) => {
    setAttachments([...attachments, file]);
    return false;
  };


  const removeAttachment = (file) => {
    setAttachments(attachments.filter((item) => item.uid !== file.uid));
  };
  const handleSelectedChannel = async (channel) => {
    const findChannel = channels.find((chan) => chan._id === channel.key);
    setSelectedChannel(findChannel);
    navigate(`?channelId=${findChannel._id}`, { replace: true });
  };

  return (
    <Layout style={{ height: "100vh", background: "#f5f5f5" }}>
      {/* Left Sidebar */}
      <Sider
        width={300}
        theme="light"
        style={{ borderRight: "1px solid #ddd" }}
      >
        <ChannelSidebar
          channels={channels}
          handleSelectedChannel={handleSelectedChannel}
          loadingChannels={loadingChannels}
          user={user}
          societyId={societies?.[0]?.societyId?._id}
        />
      </Sider>

      {/* Main Content */}
      <Layout>
        <Header
          style={{
            background: "#fff",
            borderBottom: "1px solid #ddd",
            padding: "16px 24px",
            height: "20%",
            flexDirection: "column",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <h2 className="text-3xl">{`#${
            selectedChannel?.channelName || "Channel"
          }`}</h2>
          <Text type="secondary">{selectedChannel?.description}</Text>
        </Header>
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
        </Content>
      </Layout>

      {/* Right Sidebar */}
      <Sider
        width={100}
        theme="light"
        style={{ borderLeft: "1px solid #ddd", background: "#fff" }}
      >
        <SocietySidebar societies={societies} loading={loading} />
      </Sider>
    </Layout>
  );
};

export default Chatroom;
