import { useState, useEffect } from 'react';
import { ArrowPathIcon, UserCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const TopBar = ({ onReset }) => {
  const [showToast, setShowToast] = useState(false);

  const handleReset = () => {
    onReset();
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className="h-16 bg-gradient-to-r from-gray-900 via-gray-900 to-gray-950 border-b border-gray-800/50 flex items-center justify-between px-6 shadow-lg">
      <div className="flex items-center space-x-4">
        <h2 className="text-lg font-semibold text-white bg-clip-text">
          Center Manager Recruitment
        </h2>
        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-medium rounded-full border border-indigo-500/30">
          Live Demo
        </span>
      </div>

      <div className="flex items-center space-x-4">
        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-white rounded-lg transition-all duration-200 border border-gray-700/50 hover:border-gray-600/50 hover:shadow-lg hover:shadow-gray-700/20 transform hover:scale-105"
          title="Reset to original dataset"
        >
          <ArrowPathIcon className="w-4 h-4" />
          <span className="text-sm font-medium">Reset</span>
        </button>

        {/* Profile */}
        <div className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 rounded-lg border border-gray-700/50 backdrop-blur-sm">
          <UserCircleIcon className="w-5 h-5 text-indigo-400" />
          <span className="text-sm text-gray-300 font-medium">HR Admin</span>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-6 z-50 animate-slide-in">
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white px-5 py-3 rounded-lg shadow-lg shadow-green-600/30 flex items-center space-x-3 border border-green-400/30">
            <CheckCircleIcon className="w-5 h-5" />
            <span className="font-medium">Data reset successfully!</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopBar;
