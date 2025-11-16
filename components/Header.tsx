
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center space-x-4 border-b border-gray-200 dark:border-gray-700">
      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
        OM
      </div>
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">OnboardMate</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Your friendly onboarding assistant</p>
      </div>
    </header>
  );
};

export default Header;
