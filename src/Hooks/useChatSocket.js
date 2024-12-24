import axios from "axios";
import { useEffect } from "react";
import { useSocket } from "./useSocket"; // Import the new socket hook

export const useChatSocket = ({
  selectedChannel,
  updateMessages,
  messages,
}) => {
  const socket = useSocket(); // Use the socket instance from the hook
  const backendUrl = "https://campus-link-hbro.onrender.com"; // Replace with your server URL
  useEffect(() => {
    if (selectedChannel?._id && socket?.current) {
      // Join the selected channel room
      socket.current.emit("joinChannel", { channelId: selectedChannel._id });
      // Listen for real-time messages in the channel
      socket.current.on("newMessage", (data) => {
        console.log("New Message Received:", data);
        console.log(messages);
        // console.log("Previous Messages:", updateMessages);
        updateMessages((prevMessages = []) => [...prevMessages, data.message]);
      });

      // Listen for updated messages
      socket.current.on("messageUpdated", ({ message }) => {
        console.log("Message Updated:", message);

        // Update the specific message in the UI
        updateMessages((prevMessages) =>
          prevMessages.map((msg) => (msg._id === message._id ? message : msg))
        );
      });

      // Listen for messageDeleted event
      socket.current.on("messageDeleted", ({ messageId }) => {
        console.log("Message Deleted:", messageId);

        // Remove the specific message from the UI
        updateMessages((prevMessages) =>
          prevMessages.filter((msg) => msg._id !== messageId)
        );
      });

      // Cleanup on channel change or unmount
      return () => {
        socket.current.emit("leaveChannel", { channelId: selectedChannel._id });
        socket.current.off("messageUpdated");
      };
    }
  }, [selectedChannel, socket, updateMessages]);

  // useEffect(() => {
  //   if (selectedChannel?._id && socket?.current) {
  //     // Join the selected channel room
  //     socket.current.emit("joinChannel", { channelId: selectedChannel._id });
  //     console.log(`Joined channel: ${selectedChannel._id}`);

  //     // Listen for real-time messages in the channel
  //     socket.current.on("newMessage", (data) => {
  //       console.log("New Message Received:", data);
  //       console.log(messages);
  //       // console.log("Previous Messages:", updateMessages);
  //       updateMessages((prevMessages = []) => [...prevMessages, data.message]);
  //     });

  //     // Listen for message updates

  //     // Cleanup on channel change or unmount
  //     return () => {
  //       socket.current.emit("leaveChannel", { channelId: selectedChannel._id });
  //       socket.current.off("newMessage");
  //       console.log(`Left channel: ${selectedChannel._id}`);
  //     };
  //   }
  // }, [selectedChannel, socket, updateMessages]);

  const sendMessage = async (message) => {
    try {
      console.log(
        "Message Sent:",
        message.text,
        "Attachments:",
        message.attachments
      );

      const data = new FormData();
      data.append("text", message?.text);
      // Append each file individually to FormData
      if (message.attachments && Array.isArray(message.attachments)) {
        console.log("Appending Files:");
        message.attachments.forEach((file, index) => {
          console.log(`Appending file ${index}:`, file);
          data.append("attachments", file); // Use 'attachments' as the backend expects
        });
      }

      const config = {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      };

      // Send the message via REST API
      const res = await axios.post(
        `${backendUrl}/api/messages/sendMessage/${selectedChannel?._id}`,
        data,
        config
      );

      if (res.status === 200) {
        console.log("Message Sent Successfully:", res.data);
        // Socket.io will handle real-time update
      }
    } catch (error) {
      console.error("Error Sending Message:", error);
    }
  };

  const getMessages = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/messages/getMessages/${selectedChannel?._id}`
      );

      if (res.status === 200) {
        console.log("Fetched Messages:", res.data);
        updateMessages(res.data.data || []); // Ensure the fallback is an empty array
      }
    } catch (error) {
      console.error("Error Fetching Messages:", error);
    }
  };

  const deleteMessage = async (messageId) => {
    try {
      const res = await axios.delete(
        `${backendUrl}/api/messages/deleteMessage/${messageId}`
      );

      if (res.status === 200) {
        console.log("Message Deleted Successfully");
      }
    } catch (error) {
      console.error("Error Deleting Message:", error);
    }
  };

  const editMessage = async (messageId, message) => {
    try {
      console.log(message);
      const data = new FormData();
      data.append("text", message.text);
      // Append each file individually to FormData
      if (message.attachments && Array.isArray(message.attachments)) {
        console.log("Appending Files:");
        message.attachments.forEach((file, index) => {
          console.log(`Appending file ${index}:`, file);
          data.append("attachments", file); // Use 'attachments' as the backend expects
        });
      }

      const res = await axios.put(
        `${backendUrl}/api/messages/updateMessage/${messageId}`,
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      if (res.status === 200) {
        console.log("Message Updated Successfully");
        getMessages(); // Refresh messages after edit
      }
    } catch (error) {
      console.error("Error Editing Message:", error);
    }
  };

  return { sendMessage, getMessages, deleteMessage, editMessage };
};
