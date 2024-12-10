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
  Button,
  Upload,
} from "antd";
import {
  NotificationOutlined,
  PaperClipOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../Actions/societyactions";
import { getChannels } from "../../Actions/ChannelActions";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;
const { TextArea } = Input;

const Chatroom = () => {
  const [selectedChannel, setSelectedChannel] = useState({});
  const [messageText, setMessageText] = useState("");
  const [attachments, setAttachments] = useState([]);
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
      message.error(error);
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
      }
    }
  }, [dispatch, societies]);

  const handleSelectedChannel = (channel) => {
    const findChannel = channels.find((chan) => chan._id === channel.key);
    setSelectedChannel(findChannel);
  };

  const handleSendMessage = () => {
    if (!messageText.trim() && attachments.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    console.log("Message Sent:", messageText, "Attachments:", attachments);

    // Reset input and attachments after sending
    const newMessage = {
      id: Date.now(), // Unique ID for the message
      user: user?.name || "Anonymous", // Replace with actual user info
      text: messageText,
      attachments: attachments.map((file) => ({
        name: file.name,
        url: URL.createObjectURL(file), // Create a URL for local preview
      })),
      timestamp: new Date().toLocaleTimeString(),
    };
  
    setMessageText("");
    setAttachments([]);
    setSelectedChannel((prev) => ({
      ...prev,
      messages: [...(prev.messages || []), newMessage], // Append the new message
    }));
    console.log(selectedChannel)
    message.success("Message sent!");
  };

  const handleAttachment = (file) => {
    setAttachments([...attachments, file]);
    return false; // Prevent default upload behavior
  };

  const removeAttachment = (file) => {
    setAttachments(attachments.filter((item) => item.uid !== file.uid));
  };

  return (
    <Layout style={{ height: "100vh", background: "#f5f5f5" }}>
      {/* Left Sidebar: Channels */}
      <Sider
        width={300}
        theme="light"
        style={{ borderRight: "1px solid #ddd" }}
      >
        {loadingChannels ? (
          <p>Loading Channels...</p>
        ) : (
          <Menu
            mode="inline"
            onClick={(item) => handleSelectedChannel(item)}
            items={channels?.map((channel) => ({
              key: channel._id,
              label: channel.channelName,
              icon: <NotificationOutlined />,
            }))}
          />
        )}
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
          <h2 style={{ margin: 0 }}>{`#${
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
          {/* Messages Section */}
          <div
            style={{
              flexGrow: 1,
              overflowY: "auto",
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
                      {msg.attachments?.length > 0 && (
                        <div>
                          {msg.attachments.map((file, idx) => (
                            <a
                            href={file.url}
                            download={file.name}
                            style={{ color: "#1890ff", textDecoration: "underline" }}
                          >
                            {file.name}
                          </a>
                          ))}
                        </div>
                      )}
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

          {/* Attachments Preview */}
          {attachments.length > 0 && (
            <div style={{ marginTop: "8px" }}>
              {attachments.map((file) => (
                <Badge
                  key={file.uid}
                  count="x"
                  onClick={() => removeAttachment(file)}
                  style={{ cursor: "pointer" }}
                >
                  <Button style={{ marginRight: "8px" }}>{file.name}</Button>
                </Badge>
              ))}
            </div>
          )}

          {/* Message Input */}
          <div
            style={{ display: "flex", alignItems: "center", marginTop: "8px" }}
          >
            <Upload beforeUpload={handleAttachment} showUploadList={false}>
              <Button icon={<PaperClipOutlined />} />
            </Upload>
            <TextArea
              placeholder="Type a message..."
              autoSize={{ minRows: 1, maxRows: 3 }}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              style={{ flex: 1, margin: "0 8px" }}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSendMessage}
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
                src={society.societyId.picture}
                style={{ marginBottom: "16px", cursor: "pointer" }}
              />
            </Badge>
          ))
        )}
      </Sider>
    </Layout>
  );
};

export default Chatroom;
