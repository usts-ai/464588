import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface HeaderProps {
  notifications: number;
  toggleSidebar: () => void;
  isMobile: boolean;
}

const Header: React.FC<HeaderProps> = ({ notifications, toggleSidebar, isMobile }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <motion.header 
      className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-3 px-4 md:px-6 flex items-center justify-between shadow-lg"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center">
        {isMobile && (
          <button onClick={toggleSidebar} className="mr-4 text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
        >
          <svg className="w-8 h-8 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <h1 className="text-xl font-bold">SocialPulse</h1>
        </motion.div>
      </div>

      <div className="flex items-center space-x-4">
        <motion.div
          className="relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <button className="p-1 rounded-full hover:bg-blue-500 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          {notifications > 0 && (
            <motion.span 
              className="absolute -top-1 -right-1 bg-red-500 text-xs text-white font-bold rounded-full h-5 w-5 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
            >
              {notifications}
            </motion.span>
          )}
        </motion.div>

        <div className="relative">
          <motion.button 
            className="flex items-center focus:outline-none"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
              alt="Profile" 
              className="w-8 h-8 rounded-full border-2 border-white"
              whileHover={{ borderColor: "#90cdf4" }}
            />
            <span className="hidden md:block ml-2">Thomas Martin</span>
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>

          {isProfileOpen && (
            <motion.div 
              className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 text-gray-800"
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <a href="#profile" className="block px-4 py-2 text-sm hover:bg-gray-100">Mon profil</a>
              <a href="#settings" className="block px-4 py-2 text-sm hover:bg-gray-100">Paramètres</a>
              <a href="#logout" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Déconnexion</a>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
