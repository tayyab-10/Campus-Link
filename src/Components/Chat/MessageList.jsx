import React, { useState, useEffect, useRef } from "react";
import { List, Typography, Divider } from "antd";
import Message from "./Message";
import ReusableModal from "../ReusableModal/ReusableModal";

const { Text } = Typography;

const MessageList = ({
  messages,
  currentUserId,
  onEditMessage,
  onDeleteMessage,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(null);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
  };

  const groupedMessages = messages.reduce((acc, message) => {
    const dateKey = formatDate(message.createdAt);
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(message);
    return acc;
  }, {});

  const handleEdit = (message) => {
    setCurrentMessage(message);
    setIsModalOpen(true);
  };

  return (
    <div className="h-full overflow-y-auto p-4 bg-gray-50">
      {Object.entries(groupedMessages).map(([date, dateMessages]) => (
        <div key={date}>
          <Divider className="text-xs text-gray-400">{date}</Divider>
          <List
            dataSource={dateMessages}
            renderItem={(msg) => (
              <Message
                message={msg}
                isSender={msg.userId?._id === currentUserId}
                onEdit={handleEdit}
                onDelete={onDeleteMessage}
                currentUserId={currentUserId}
              />
            )}
          />
        </div>
      ))}
      <div ref={messagesEndRef} />

      {/* Edit Message Modal */}
      <ReusableModal
        inputs={[
          {
            name: "text",
            label: "Edit Message",
            type: "textarea",
            required: true,
            initialValue: currentMessage?.text,
          },
        ]}
        open={isModalOpen}
        setOpen={setIsModalOpen}
        formTitle="Edit Message"
        buttonText="Save Changes"
        onSubmit={(values) => {
          onEditMessage(currentMessage._id, values);
          setIsModalOpen(false);
        }}
      />
    </div>
  );
};

export default MessageList;