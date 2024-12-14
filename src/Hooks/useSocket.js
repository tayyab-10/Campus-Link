// src/Hooks/useSocket.js
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:4001"; // Replace with your backend URL

export const useSocket = () => {
  const socketRef = useRef(null);

  useEffect(() => {
    // Initialize the Socket.io client connection
    socketRef.current = io(SOCKET_URL);

    // Check if connected successfully
    socketRef.current.on("connect", () => {
      console.log("Socket connected:", socketRef.current.id);
    });

    // Handle disconnection
    socketRef.current.on("disconnect", () => {
      console.log("Socket disconnected");
    });

    // Clean up on unmount
    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  return socketRef;
};
