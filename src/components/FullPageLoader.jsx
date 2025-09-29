// components/FullPageLoader.js
// components/FullPageLoader.js
import React from 'react';

const FullPageLoader = ({ text = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center z-50">
      {/* Replace this div with your actual logo component or img tag */}
      <div className="mb-4 text-2xl font-bold text-blue-600">
        Loading RRAC Healthcare..
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
        <span className="text-gray-600">{text}</span>
      </div>
    </div>
  );
};

export default FullPageLoader;