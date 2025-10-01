import React, { useEffect, useState } from "react";
import { Input, Button, List, Typography, Upload, Badge, message } from "antd";
import { PaperClipOutlined, SendOutlined } from "@ant-design/icons";
import { useChatSocket } from "../../Hooks/useChatSocket";
const { TextArea } = Input;
const { Text } = Typography;

const MessagesDisplaySection = ({ selectedChannel }) => {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const { sendMessage, getMessages } = useChatSocket({
    channelId: selectedChannel?._id,
    updateMessages: setMessages,
  });

  useEffect(() => {
    if (selectedChannel?._id) {
      getMessages();
    }
  }, [selectedChannel]);

  const handleSendMessage = async () => {
    if (!messageText.trim() && attachments.length === 0) {
      message.error("Cannot send an empty message!");
      return;
    }
    const msg = { text: messageText, attachments: attachments };
    await sendMessage(msg);
    setMessageText("");
    setAttachments([]);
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
    <div style={{ padding: "16px", background: "#fff", flexGrow: 1 }}>
      {/* Channel Header */}
      <div style={{ marginBottom: "16px" }}>
        <h2>#{selectedChannel?.channelName}</h2>
        <Text type="secondary">{selectedChannel?.description}</Text>
      </div>

      {/* Messages List */}
      <div
        style={{
          overflowY: "auto",
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          background: "#f9f9f9",
          maxHeight: "60vh",
        }}
      >
        {messages?.length > 0 ? (
          <List
            dataSource={messages}
            renderItem={(msg) => (
              <List.Item>
                <div>
                  <strong>{msg.userId.name}</strong>
                  <p>{msg.text}</p>
                  {msg.attachment?.length > 0 && (
                    <div>
                      {msg.attachment.map((file, idx) => (
                        <a
                          href={file.url}
                          download={file.name}
                          style={{
                            color: "#1890ff",
                            textDecoration: "underline",
                          }}
                          key={idx}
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
      <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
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
    </div>
  );
};

export default MessagesDisplaySection;
