import React from 'react';
import { motion } from 'framer-motion';
import { NotificationType } from '../data/socialData';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

interface NotificationCardProps {
  notification: NotificationType;
}

const NotificationCard: React.FC<NotificationCardProps> = ({ notification }) => {
  const getPlatformColor = (platform: string): string => {
    switch (platform) {
      case 'facebook':
        return 'bg-blue-600';
      case 'twitter':
        return 'bg-sky-400';
      case 'instagram':
        return 'bg-pink-600';
      case 'linkedin':
        return 'bg-blue-800';
      default:
        return 'bg-gray-600';
    }
  };

  const getIconByType = (type: string) => {
    switch (type) {
      case 'comment':
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        );
      case 'mention':
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        );
      case 'message':
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        );
      case 'like':
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        );
      default:
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        );
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return formatDistanceToNow(date, { addSuffix: true, locale: fr });
  };

  return (
    <motion.div 
      className={`bg-white rounded-lg shadow-sm p-4 mb-3 border-l-4 ${notification.isRead ? 'border-gray-200' : 'border-blue-500'}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.01, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
    >
      <div className="flex">
        <div className="mr-4">
          <div className={`rounded-full p-2 ${getPlatformColor(notification.platform)}`}>
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {getIconByType(notification.type)}
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-1">
            <div>
              <span className="font-medium text-gray-800">{notification.user}</span>
              {notification.type === 'like' && (
                <span className="text-gray-600"> {notification.content}</span>
              )}
            </div>
            <span className="text-xs text-gray-500">{formatDate(notification.date)}</span>
          </div>
          
          {notification.type !== 'like' && (
            <p className="text-sm text-gray-600 line-clamp-2">{notification.content}</p>
          )}
          
          <div className="mt-2 flex justify-between items-center">
            <div className="flex space-x-2">
              <button className="text-xs font-medium text-blue-600 hover:text-blue-800">
                Voir
              </button>
              <button className="text-xs font-medium text-gray-500 hover:text-gray-700">
                Répondre
              </button>
            </div>
            
            {!notification.isRead && (
              <span className="inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NotificationCard;
