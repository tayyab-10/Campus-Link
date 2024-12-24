import React from "react";
import { Avatar, Card, Button, Dropdown, Menu, Typography } from "antd";
import { EditOutlined, MoreOutlined, DeleteOutlined } from "@ant-design/icons";

const { Text } = Typography;

const Message = ({ message, isSender, onEdit, onDelete, currentUserId }) => {
  const menu = (
    <Menu>
      <Menu.Item
        key="edit"
        onClick={() => onEdit(message)}
        icon={<EditOutlined />}
      >
        Edit
      </Menu.Item>

      <Menu.Item
        key="delete"
        onClick={() => onDelete(message._id)}
        danger
        icon={<DeleteOutlined />}
      >
        Delete
      </Menu.Item>
    </Menu>
  );

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isSender ? "flex-end" : "flex-start",
        padding: "12px 0",
        alignItems: "flex-start",
        position: "relative",
      }}
    >
      {/* Avatar for Receiver */}
      {!isSender && (
        <Avatar
          size={40}
          src={message.userId?.avatar?.url}
          style={{ marginRight: "12px" }}
        />
      )}

      {/* Message Content */}
      <Card
        bordered={false}
        style={{
          background: isSender ? "#e1ffc7" : "#ffffff",
          color: "#333",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.2)",
          borderRadius: "12px",
          maxWidth: "70%",
          position: "relative",
        }}
      >
        <div className="flex flex-col items-start justify-center">
          {/* Sender Name */}
          {!isSender && (
            <Text strong style={{ fontSize: "14px", marginBottom: "4px" }}>
              {message.userId?.name || "Unknown User"}
            </Text>
          )}

          {/* Message Text */}
          <div>
            <Text style={{ fontSize: "14px" }}>{message.text}</Text>

            {/* Attachments */}
            {message.attachments?.length > 0 && (
              <div style={{ marginTop: "8px" }}>
                {message.attachments.map((file, idx) => (
                  <a
                    href={file.url}
                    download={file.name}
                    key={idx}
                    style={{
                      display: "block",
                      color: "#1890ff",
                      textDecoration: "underline",
                      marginTop: "4px",
                    }}
                  >
                    📎 {file.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Timestamp */}
          <Text
            type="secondary"
            style={{
              fontSize: "12px",
              display: "block",
              marginTop: "8px",
            }}
          >
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </div>

        {/* Vertical Three Dots Menu */}
        {isSender && (
          <Dropdown overlay={menu} trigger={["click"]}>
            <Button
              type="text"
              icon={<MoreOutlined />}
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                cursor: "pointer",
              }}
            />
          </Dropdown>
        )}
      </Card>
    </div>
  );
};

export default Message;
