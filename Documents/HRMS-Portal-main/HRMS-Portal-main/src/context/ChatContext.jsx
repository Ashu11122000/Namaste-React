// src/context/ChatContext.jsx
import React, { createContext, useContext, useState } from "react";

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState({});

  const sendMessage = (userId, text) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMessage = {
      text,
      sender: "me",
      timestamp,
    };

    setMessages(prev => {
      const userMessages = prev[userId] || [];
      return {
        ...prev,
        [userId]: [...userMessages, newMessage],
      };
    });

    // Simulate reply after 2 seconds
    setTimeout(() => {
      const replyMessage = {
        text: "Got it! 👍",
        sender: "them",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => {
        const userMessages = prev[userId] || [];
        return {
          ...prev,
          [userId]: [...userMessages, replyMessage],
        };
      });
    }, 2000);
  };

  return (
    <ChatContext.Provider value={{ selectedUser, setSelectedUser, messages, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
};
