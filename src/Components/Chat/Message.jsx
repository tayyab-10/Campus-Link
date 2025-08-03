import React from "react";
import { Avatar, Button, Dropdown, Menu, Typography } from "antd";
import { EditOutlined, MoreOutlined, DeleteOutlined, CheckOutlined } from "@ant-design/icons";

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
    <div className={`flex mb-1 px-2 ${isSender ? "justify-end" : "justify-start"}`}>
      {/* Avatar (only for received messages) */}
      {!isSender && (
        <Avatar
          size={32}
          src={message.userId?.avatar?.url}
          className="mt-1 mr-2"
        />
      )}

      {/* Message Bubble */}
      <div className={`relative max-w-xs md:max-w-md ${isSender ? "flex-row-reverse" : ""}`}>
        <div
          className={`relative inline-block px-3 py-2 rounded-lg ${isSender ? 
            "bg-[#d9fdd3] rounded-tr-none" : 
            "bg-white rounded-tl-none"} shadow-sm`}
        >
          {/* Sender name (only for received messages) */}
          {!isSender && (
            <Text strong className="block text-xs text-[#128C7E] mb-1">
              {message.userId?.name}
            </Text>
          )}

          {/* Message text */}
          <Text className="block text-sm">{message.text}</Text>

          {/* Attachments */}
          {message.attachments?.length > 0 && (
            <div className="mt-1">
              {message.attachments.map((file, idx) => (
                <a
                  key={idx}
                  href={file.url}
                  className="flex items-center text-[#128C7E] text-xs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="mr-1">📎</span>
                  {file.name}
                </a>
              ))}
            </div>
          )}

          {/* Timestamp and status */}
          <div className="flex items-center justify-end mt-0.5 gap-1">
            <Text type="secondary" className="text-[10px] text-gray-500">
              {new Date(message.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
            {isSender && (
              <CheckOutlined className="text-[10px] text-gray-500" />
            )}
          </div>

          {/* Message menu (only for sent messages) */}
          {isSender && (
            <Dropdown overlay={menu} trigger={["click"]} placement="bottomRight">
              <Button
                type="text"
                icon={<MoreOutlined className="text-xs" />}
                className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                size="small"
              />
            </Dropdown>
          )}
        </div>

        {/* Tail for message bubble */}
        <div
          className={`absolute w-3 h-3 ${isSender ? 
            "right-0 -mr-3 bg-[#d9fdd3] rounded-br-full" : 
            "left-0 -ml-3 bg-white rounded-bl-full"}`}
          style={{
            clipPath: isSender ? 
              "polygon(0 0, 100% 0, 100% 100%)" : 
              "polygon(0 0, 100% 0, 0 100%)"
          }}
        />
      </div>
    </div>
  );
};

export default Message;