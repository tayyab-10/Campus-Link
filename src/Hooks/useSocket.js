// src/Hooks/useSocket.js
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

export const useSocket = ({ userId, onNotificationReceived }) => {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!userId) return;

    // Initialize socket connection
    socketRef.current = io(SOCKET_URL, {
      withCredentials: true,
    });

    const socket = socketRef.current;

    // Join personal user room
    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
      socket.emit("join", userId);
    });

    // Handle incoming notifications
    socket.on("newNotification", ({ notification }) => {
      console.log("🔔 New Notification:", notification);
      if (onNotificationReceived) {
        onNotificationReceived(notification); // Optional callback
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });

    // Clean up on unmount
    return () => {
      socket.disconnect();
    };
  }, [userId, onNotificationReceived]);

  return socketRef;
};
