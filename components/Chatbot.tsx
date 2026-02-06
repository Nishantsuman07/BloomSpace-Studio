
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { ChatIcon, CloseIcon, SendIcon } from './icons';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, text: "Hi there! I'm the BloomSpace assistant. How can I help you today? You can ask about our services or how to contact us.", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const generateBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();
    if (lowerInput.includes('service') || lowerInput.includes('what do you do')) {
      return 'We specialize in Interior & Exterior Planning, 2D & 3D Visualization, and Immersive 3D Video Experiences. We focus on bringing architectural concepts to life!';
    }
    if (lowerInput.includes('contact') || lowerInput.includes('email') || lowerInput.includes('phone')) {
      return 'You can reach us at studiobloomspace@gmail.com or call us at 9508608513. We look forward to hearing from you!';
    }
    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return 'Hello! How can I assist you with your design needs?';
    }
     if (lowerInput.includes('portfolio') || lowerInput.includes('work')) {
      return 'You can see our work in the portfolio section of our website! If you want to see more, feel free to contact us.';
    }
    return "I'm sorry, I'm not sure how to answer that. Please ask about our services or contact information, or get in touch with our team for more detailed questions.";
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const botResponseText = generateBotResponse(inputValue);
      const botMessage: ChatMessage = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-brand-green text-white rounded-full p-4 shadow-lg hover:bg-brand-green-light transform transition-all duration-300 hover:scale-110 focus:outline-none"
          aria-label={isOpen ? 'Close chat' : 'Open chat'}
        >
          {isOpen ? <CloseIcon className="w-6 h-6" /> : <ChatIcon className="w-6 h-6" />}
        </button>
      </div>
      
      <div className={`fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <div className="p-4 bg-brand-green text-white">
          <h3 className="font-serif font-bold text-lg">BloomSpace Assistant</h3>
        </div>
        <div className="h-96 p-4 overflow-y-auto bg-brand-gray flex flex-col space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-end ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-4 py-2 rounded-2xl max-w-xs md:max-w-sm ${msg.sender === 'user' ? 'bg-brand-green text-white rounded-br-none' : 'bg-white text-text-dark rounded-bl-none'}`}>
                <p className="text-sm font-sans">{msg.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSendMessage} className="p-4 border-t flex items-center bg-white">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a question..."
            className="flex-grow px-4 py-2 bg-brand-gray rounded-full border-transparent focus:border-brand-green focus:ring-brand-green transition"
          />
          <button type="submit" className="ml-3 text-brand-green hover:text-brand-green-light transition-colors" aria-label="Send message">
            <SendIcon className="w-6 h-6" />
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;
