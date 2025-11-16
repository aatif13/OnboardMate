
import React from 'react';
import { Message, Sender } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const bubbleClasses = isUser
    ? 'bg-blue-500 text-white rounded-br-none'
    : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none';

  const containerClasses = isUser
    ? 'flex justify-end items-start space-x-3'
    : 'flex justify-start items-start space-x-3';

  const Avatar: React.FC = () => {
    const avatarClasses = isUser
        ? 'w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 font-semibold'
        : 'w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold';
    const avatarText = isUser ? 'You' : 'AI';

    return <div className={avatarClasses}>{avatarText}</div>;
  }

  return (
    <div className={containerClasses}>
      {!isUser && <Avatar />}
      <div className={`p-3 rounded-lg shadow-md max-w-lg ${bubbleClasses}`}>
        {/* Using a div with whitespace-pre-wrap to render newlines from the model */}
        <div className="whitespace-pre-wrap">{message.text}</div>
      </div>
      {isUser && <Avatar />}
    </div>
  );
};

export default MessageBubble;
