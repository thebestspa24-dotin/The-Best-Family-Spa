
import React from 'react';

const FloatingButtons: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-3">
      <a href="#booking" className="bg-white text-gray-800 font-semibold px-5 py-3 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center">
        Contact us
      </a>
      <a href="#" className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-110">
        <i className="fas fa-comment-dots"></i>
      </a>
    </div>
  );
};

export default FloatingButtons;
