import React, { useState, useEffect, useRef } from 'react';
import { FaComments, FaTimes, FaPaperPlane } from 'react-icons/fa';
import axios from 'axios';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const toggleChatbot = () => setIsOpen(!isOpen);

  const predefinedAnswers = (question) => {
    const lowerCaseQuestion = question.toLowerCase();
  
    if (lowerCaseQuestion.includes('creator')) {
      return "The creator of this app is Muhammad Tayyab with a little involvement of his mate Salman Nawaz. Tayyab is a undergraduate student at UET Lahore who is currently pursuing his bachelor's degree in Computer Science.";
    }
    if (lowerCaseQuestion.includes('idea') && lowerCaseQuestion.includes('societies')) {
      return "The idea to link societies belongs to the team at ONEDEV Software House.";
    }
    if (lowerCaseQuestion.includes('who made') || lowerCaseQuestion.includes('developed by')) {
      return "This app is proudly developed by ONEDEV Software House.";
    }
    if (lowerCaseQuestion.includes('contact') || lowerCaseQuestion.includes('support')) {
      return "You can contact us at support@onedev.com.";
    }
  
    return null; 
  };
  

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
  
    const newMessage = { sender: 'user', text: userInput };
    setMessages((prev) => [...prev, newMessage]);
    setUserInput('');
    setLoading(true);
  
    // Check if there’s a predefined answer
    const predefined = predefinedAnswers(newMessage.text);
    if (predefined) {
      setMessages((prev) => [...prev, { sender: 'bot', text: predefined }]);
      setLoading(false);
      return;
    }
  
    // If not predefined, call the backend
    try {
      const response = await axios.post('https://campus-link-hbro.onrender.com/api/chatbot', {
        message: newMessage.text,
      });
  
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: response.data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: 'Oops! Something went wrong.' },
      ]);
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={toggleChatbot}
          className="fixed bottom-5 right-5 md:bottom-6 md:right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-xl transition-transform hover:scale-110 animate-bounce z-[9999]"
        >
          <FaComments size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 md:bottom-6 md:right-6 w-72 md:w-96 h-[450px] bg-white shadow-2xl rounded-2xl flex flex-col border border-gray-300 overflow-hidden transition-all duration-300 z-[9999]">
          {/* Header */}
          <div className="flex items-center justify-between bg-blue-600 text-white p-4 rounded-t-2xl">
            <h3 className="text-lg font-semibold">Campus Link Assistant</h3>
            <button onClick={toggleChatbot} className="hover:text-gray-300 transition">
              <FaTimes size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto flex flex-col gap-2 bg-gray-100">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-3 max-w-[80%] rounded-xl text-sm shadow-md ${
                  msg.sender === 'user'
                    ? 'bg-blue-500 text-white self-end rounded-br-none'
                    : 'bg-gray-300 text-gray-900 self-start rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && <div className="text-gray-500 italic text-sm">Thinking...</div>}
            <div ref={chatEndRef}></div>
          </div>

          {/* Input */}
          <div className="flex p-3 border-t border-gray-200 bg-white gap-2">
            <input
              type="text"
              placeholder="Ask something..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            />
            <button
              onClick={handleSendMessage}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition"
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
