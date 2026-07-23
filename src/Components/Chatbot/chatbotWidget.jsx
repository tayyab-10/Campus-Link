import React, { useState, useEffect, useRef } from 'react';
import { FaComments, FaTimes, FaPaperPlane, FaRobot, FaLightbulb } from 'react-icons/fa';
import { BsThreeDots } from 'react-icons/bs';
import axios from 'axios';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hideChatIcon, setHideChatIcon] = useState(false);
  // Listen for SpeedDial open/close events
  useEffect(() => {
    const handleSpeedDial = (e) => {
      setHideChatIcon(e.detail === 'open');
    };
    window.addEventListener('speeddial-toggle', handleSpeedDial);
    return () => window.removeEventListener('speeddial-toggle', handleSpeedDial);
  }, []);
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi there! 👋 I'm Campus Link Assistant. I can help you with information about societies, events, and more. How can I assist you today?",
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const chatEndRef = useRef(null);

  const BASE_URL =
    process.env.REACT_APP_DEVELOPMENT === "development"
      ? process.env.REACT_APP_LOCAL_DEV_URL
      : process.env.REACT_APP_PROD_DEV_URL;

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const minimizeChat = () => setIsMinimized(true);
  const maximizeChat = () => setIsMinimized(false);

  const predefinedAnswers = (question) => {
    const lowerCaseQuestion = question.toLowerCase();

    if (lowerCaseQuestion.includes('creator') || lowerCaseQuestion.includes('tayyab')) {
      return "The creator of this app is Muhammad Tayyab. Tayyab is a final year Computer Science student at UET Lahore.";
    }
    if (lowerCaseQuestion.includes('idea') && lowerCaseQuestion.includes('societies')) {
      return "The innovative idea to link societies was conceived by the Muhammad Tayyab. Tayyab is passionate about enhancing campus life through technology.";
    }
    if (lowerCaseQuestion.includes('who made') || lowerCaseQuestion.includes('developed by') || lowerCaseQuestion.includes('onedev')) {
      return "This app is proudly developed by ONEDEV Software House, a team dedicated to creating innovative solutions for campus life.";
    }
    if (lowerCaseQuestion.includes('contact') || lowerCaseQuestion.includes('support') || lowerCaseQuestion.includes('help')) {
      return "You can reach our support team at support@onedev.com. We're here to help! 📧";
    }
    if (lowerCaseQuestion.includes('hello') || lowerCaseQuestion.includes('hi') || lowerCaseQuestion.includes('hey')) {
      return "Hello! 👋 How can I help you with Campus Link today?";
    }
    if (lowerCaseQuestion.includes('thank')) {
      return "You're welcome! 😊 Is there anything else I can help you with?";
    }
    if (lowerCaseQuestion.includes('societies') || lowerCaseQuestion.includes('clubs')) {
      return "Campus Link helps you discover and join various societies and clubs. You can browse societies, see their events, and connect with members!";
    }
    if (lowerCaseQuestion.includes('event') || lowerCaseQuestion.includes('activities')) {
      return "You can explore upcoming events in the Events section. Societies post their activities there for everyone to join! 🎉";
    }

    return null;
  };

  const quickQuestions = [
    "What can you do?",
    "Tell me about societies",
    "How to join events?",
    "Who created this app?"
  ];

  const handleQuickQuestion = (question) => {
    // Show user message
    setMessages((prev) => [...prev, { sender: 'user', text: question }]);
    setLoading(true);
    // Provide instant answer for each quick question
    let answer = '';
    switch (question) {
      case 'What can you do?':
        answer = "I can help you with information about societies, events, joining activities, and general campus guidance. Just ask me anything!";
        break;
      case 'Tell me about societies':
        answer = "Campus Link helps you discover and join various societies and clubs. You can browse societies, see their events, and connect with members!";
        break;
      case 'How to join events?':
        answer = "You can explore upcoming events in the Events section. Societies post their activities there for everyone to join! 🎉";
        break;
      case 'Who created this app?':
        answer = "The creator of this app is Muhammad Tayyab. Tayyab is a final year Computer Science student at UET Lahore.";
        break;
      default:
        answer = "I'm here to help!";
    }
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: answer }]);
      setLoading(false);
    }, 600);
  };

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    const newMessage = { sender: 'user', text: userInput };
    setMessages((prev) => [...prev, newMessage]);
    setUserInput('');
    setLoading(true);

    // Check if there's a predefined answer
    const predefined = predefinedAnswers(newMessage.text);
    if (predefined) {
      setTimeout(() => {
        setMessages((prev) => [...prev, { sender: 'bot', text: predefined }]);
        setLoading(false);
      }, 800);
      return;
    }

    // If not predefined, call the backend
    try {
      const response = await axios.post(`${BASE_URL}/api/chatbot`, {
        message: newMessage.text,
      });

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: 'bot', text: response.data.reply },
        ]);
        setLoading(false);
      }, 800);
    } catch (error) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: 'bot', text: 'Oops! Something went wrong. Please try again later.' },
        ]);
        setLoading(false);
      }, 800);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && !hideChatIcon && (
        <button
          onClick={toggleChatbot}
          className="fixed bottom-5 right-1 md:bottom-6 md:right-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-[9999] group"
        >
          <FaComments size={22} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2 py-1 animate-pulse">
            Live
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-5 right-5 md:bottom-6 md:right-6 w-80 md:w-96 ${isMinimized ? 'h-16' : 'h-[500px]'} bg-white shadow-2xl rounded-2xl flex flex-col border border-gray-200 overflow-hidden transition-all duration-300 z-[9999]`}>
          
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <FaRobot size={24} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Campus Assistant</h3>
                <p className="text-xs opacity-90">Online • Ready to help</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={minimizeChat} 
                className="p-1 hover:bg-white/20 rounded transition"
                title="Minimize"
              >
                <span className="text-xs">_</span>
              </button>
              <button 
                onClick={toggleChatbot} 
                className="p-1 hover:bg-white/20 rounded transition"
                title="Close"
              >
                <FaTimes size={16} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-gradient-to-b from-gray-50 to-gray-100">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'bot' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <FaRobot size={14} className="text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] p-3 rounded-2xl text-sm shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none'
                          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.sender === 'user' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-700">You</span>
                      </div>
                    )}
                  </div>
                ))}
                
                {loading && (
                  <div className="flex gap-2 justify-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <FaRobot size={14} className="text-white" />
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none p-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Questions */}
                {messages.length <= 2 && (
                  <div className="mt-4">
                    <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                      <FaLightbulb className="text-yellow-500" />
                      Try asking me:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickQuestions.map((question, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickQuestion(question)}
                          className="text-xs bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-full hover:bg-gray-50 transition-colors"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={chatEndRef}></div>
              </div>

              {/* Input */}
              <div className="p-3 border-t border-gray-200 bg-white">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                    disabled={loading}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={loading || !userInput.trim()}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white p-3 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FaPaperPlane size={14} />
                  </button>
                </div>
              </div>
            </>
          )}

          {isMinimized && (
            <div className="flex items-center justify-between p-4 cursor-pointer" onClick={maximizeChat}>
              <div className="flex items-center gap-3">
                <FaRobot size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Campus Assistant</p>
                  <p className="text-xs text-gray-500">Click to expand</p>
                </div>
              </div>
              <BsThreeDots className="text-gray-400" />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;