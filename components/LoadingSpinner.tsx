import React from 'react';

interface LoadingSpinnerProps {
  color?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ color = 'bg-blue-500' }) => {
  return (
    <div className="flex items-center justify-center space-x-2">
      <div className={`w-2 h-2 ${color} rounded-full animate-bounce [animation-delay:-0.3s]`}></div>
	    <div className={`w-2 h-2 ${color} rounded-full animate-bounce [animation-delay:-0.15s]`}></div>
	    <div className={`w-2 h-2 ${color} rounded-full animate-bounce`}></div>
    </div>
  );
};

export default LoadingSpinner;
