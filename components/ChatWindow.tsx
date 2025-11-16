
import React, { useState, useEffect, useRef } from 'react';
import type { Chat } from '@google/genai';
import { Message, Sender } from '../types';
import { initChat, sendMessage } from '../services/geminiService';
import MessageBubble from './MessageBubble';
import UserInput from './UserInput';
import LoadingSpinner from './LoadingSpinner';

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const initialize = async () => {
      try {
        chatRef.current = initChat();
        const initialResponse = await sendMessage(chatRef.current, "New hire just logged in.");
        setMessages([{ text: initialResponse, sender: Sender.Bot }]);
      } catch (error) {
        console.error("Initialization failed:", error);
        setMessages([{
          text: "Sorry, I couldn't start our conversation. Please check the setup and refresh the page.",
          sender: Sender.Bot
        }]);
      } finally {
        setIsLoading(false);
      }
    };
    initialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (userInput: string) => {
    if (!userInput.trim() || !chatRef.current) return;

    const userMessage: Message = { text: userInput, sender: Sender.User };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const botResponseText = await sendMessage(chatRef.current, userInput);
    const botMessage: Message = { text: botResponseText, sender: Sender.Bot };
    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900/50">
      <div className="flex-1 p-4 md:p-6 space-y-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))}
        {isLoading && (
            <div className="flex justify-start items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">AI</div>
                <div className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-md max-w-lg">
                    <LoadingSpinner />
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <UserInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;
