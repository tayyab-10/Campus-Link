import axios from "axios";
import { useEffect, useCallback } from "react";
import { useSocket } from "./useSocket";

export const useChatSocket = ({
  selectedChannel,
  updateMessages,
  messages,
  userId,
}) => {
  const socket = useSocket({ userId });
  const BASE_URL =
    process.env.REACT_APP_DEVELOPMENT === "development"
      ? process.env.REACT_APP_LOCAL_DEV_URL
      : process.env.REACT_APP_PROD_DEV_URL;

  // Socket effects
  useEffect(() => {
    if (selectedChannel?._id && socket?.current) {
      // Join the selected channel room
      socket.current.emit("joinChannel", {
        userId,
        channelId: selectedChannel._id,
      });

      // Ensure all previous listeners are removed to prevent duplication
      socket.current.off("newMessage");
      socket.current.off("messageUpdated");
      socket.current.off("messageDeleted");

      // Listen for real-time messages in the channel
      socket.current.on("newMessage", (data) => {
        updateMessages((prevMessages = []) => [...prevMessages, data.message]);
      });

      // Listen for updated messages
      socket.current.on("messageUpdated", ({ message }) => {
        updateMessages((prevMessages) =>
          prevMessages.map((msg) => (msg._id === message._id ? message : msg))
        );
      });

      // Listen for messageDeleted event
      socket.current.on("messageDeleted", ({ messageId }) => {
        updateMessages((prevMessages) =>
          prevMessages.filter((msg) => msg._id !== messageId)
        );
      });

      // Cleanup on channel change or unmount
      return () => {
        socket.current.emit("leaveChannel", {
          userId,
          channelId: selectedChannel._id,
        });
        socket.current.off("newMessage");
        socket.current.off("messageUpdated");
        socket.current.off("messageDeleted");
      };
    } else {
      updateMessages([]);
    }
  }, [selectedChannel?._id, socket, updateMessages, userId]);

  // Use useCallback to memoize functions
  const sendMessage = useCallback(async (formData) => {
    if (!selectedChannel?._id) {
      console.error("No channel selected");
      return;
    }

    try {
      const res = await axios.post(
        `${BASE_URL}/api/messages/sendMessage/${selectedChannel._id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      return res.data;
    } catch (error) {
      console.error(
        "Error Sending Message:",
        error.response?.data || error.message
      );
      throw error;
    }
  }, [selectedChannel?._id, BASE_URL]);

  const getMessages = useCallback(async () => {
    if (!selectedChannel?._id) return;
    
    try {
      const res = await axios.get(
        `${BASE_URL}/api/messages/getMessages/${selectedChannel._id}`
      );

      if (res.status === 200) {
        updateMessages(res.data.data || []);
      }
    } catch (error) {
      console.error("Error Fetching Messages:", error);
    }
  }, [selectedChannel?._id, BASE_URL, updateMessages]);

  const deleteMessage = useCallback(async (messageId) => {
    try {
      const res = await axios.delete(
        `${BASE_URL}/api/messages/deleteMessage/${messageId}`
      );

      if (res.status === 200) {
        console.log("Message Deleted Successfully");
      }
    } catch (error) {
      console.error("Error Deleting Message:", error);
    }
  }, [BASE_URL]);

  const editMessage = useCallback(async (messageId, message) => {
    try {
      const data = new FormData();
      data.append("text", message.text);

      if (message.attachments && Array.isArray(message.attachments)) {
        message.attachments.forEach((file) => {
          data.append("attachments", file);
        });
      }

      const res = await axios.put(
        `${BASE_URL}/api/messages/updateMessage/${messageId}`,
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      if (res.status === 200) {
        getMessages();
      }
    } catch (error) {
      console.error("Error Editing Message:", error);
    }
  }, [BASE_URL, getMessages]);

  return { sendMessage, getMessages, deleteMessage, editMessage };
};