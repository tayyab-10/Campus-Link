import React from "react";
import { Avatar, List, Typography, Card } from "antd";

const { Text } = Typography;

const MessageList = ({ messages, currentUserId }) => {
  return (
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
      {messages?.length > 0 ? (
        <List
          dataSource={messages}
          renderItem={(msg) => {
            const isSender = msg.userId?._id === currentUserId;

            return (
              <List.Item
                style={{
                  borderBottom: "none",
                  display: "flex",
                  justifyContent: isSender ? "flex-end" : "flex-start",
                  alignItems: "flex-start",
                  padding: "8px 0",
                }}
              >
                {/* Show Avatar for Receiver only */}
                {!isSender && (
                  <Avatar
                    size={40}
                    src={msg.userId?.avatar?.url}
                    style={{
                      marginRight: "12px",
                      border: "2px solid #ddd",
                    }}
                  />
                )}

                {/* Message Container */}
                <Card
                  bordered={false}
                  style={{
                    background: isSender ? "#e6f7ff" : "#ffffff",
                    color: isSender ? "#096dd9" : "#333",
                    boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)",
                    borderRadius: "8px",
                    maxWidth: "70%",
                  }}
                >
                  <div>
                    {!isSender && (
                      <strong style={{ fontSize: "14px" }}>
                        {msg.userId?.name || "Unknown User"}
                      </strong>
                    )}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "4px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "14px",
                          margin: "0",
                          color: isSender ? "#096dd9" : "#333",
                        }}
                      >
                        {msg.text}
                      </p>
                      <Text
                        type="secondary"
                        style={{ fontSize: "12px", color: "#888", marginLeft: "8px" }}
                      >
                        {new Date(msg.createdAt).toLocaleTimeString()}
                      </Text>
                    </div>

                    {/* Attachments */}
                    {msg.attachments?.length > 0 && (
                      <div style={{ marginTop: "8px" }}>
                        {msg.attachments.map((file, idx) => (
                          <a
                            href={file.url}
                            download={file.name}
                            key={idx}
                            style={{
                              display: "inline-block",
                              color: "#1890ff",
                              textDecoration: "underline",
                              marginTop: "4px",
                              marginRight: "8px",
                            }}
                          >
                            📎 {file.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </Card>

                {/* Empty space for sender to balance layout */}
                {isSender && <div style={{ width: "40px" }}></div>}
              </List.Item>
            );
          }}
        />
      ) : (
        <p style={{ textAlign: "center", color: "#888" }}>
          No messages in this channel yet.
        </p>
      )}
    </div>
  );
};

export default MessageList;
