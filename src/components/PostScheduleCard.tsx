import React from 'react';
import { motion } from 'framer-motion';
import { PostType } from '../data/socialData';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface PostScheduleCardProps {
  post: PostType;
}

const PostScheduleCard: React.FC<PostScheduleCardProps> = ({ post }) => {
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

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'facebook':
        return (
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        );
      case 'twitter':
        return (
          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        );
      case 'instagram':
        return (
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 6.5v11a1 1 0 001 1h11a1 1 0 001-1v-11a1 1 0 00-1-1h-11a1 1 0 00-1 1z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        );
      case 'linkedin':
        return (
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        );
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <span className="h-1.5 w-1.5 mr-1.5 rounded-full bg-green-500"></span>
            Publié
          </span>
        );
      case 'scheduled':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <span className="h-1.5 w-1.5 mr-1.5 rounded-full bg-blue-500"></span>
            Planifié
          </span>
        );
      case 'draft':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <span className="h-1.5 w-1.5 mr-1.5 rounded-full bg-gray-500"></span>
            Brouillon
          </span>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return format(date, "dd MMM 'à' HH'h'mm", { locale: fr });
  };

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md overflow-hidden mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.01, boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}
    >
      <div className="p-4 relative">
        <div className="flex justify-between mb-2">
          <div className="flex items-center">
            <div className={`rounded-full p-1.5 ${getPlatformColor(post.platform)} mr-2`}>
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {getPlatformIcon(post.platform)}
              </svg>
            </div>
            <span className="capitalize text-sm font-medium text-gray-700">{post.platform}</span>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(post.status)}
          </div>
        </div>
        
        <div className="text-gray-800 text-sm line-clamp-2 mb-3">
          {post.content}
        </div>
        
        {post.media && (
          <div className="mb-3 overflow-hidden rounded-md h-28 bg-gray-100">
            <img 
              src={post.media} 
              alt="Media content" 
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {formatDate(post.scheduledDate)}
          </div>
          
          {post.status === 'published' && post.engagement && (
            <div className="flex items-center space-x-3">
              <div className="flex items-center">
                <svg className="w-3.5 h-3.5 mr-0.5 text-red-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                {post.engagement.likes}
              </div>
              <div className="flex items-center">
                <svg className="w-3.5 h-3.5 mr-0.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                {post.engagement.comments}
              </div>
              <div className="flex items-center">
                <svg className="w-3.5 h-3.5 mr-0.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                {post.engagement.shares}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <motion.div 
        className="flex justify-evenly border-t border-gray-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <button className="py-2 px-4 flex-1 text-sm text-gray-600 font-medium hover:bg-gray-50 transition-colors flex justify-center items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          Modifier
        </button>
        <button className="py-2 px-4 flex-1 text-sm text-gray-600 font-medium border-l border-gray-100 hover:bg-gray-50 transition-colors flex justify-center items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          </svg>
          Dupliquer
        </button>
      </motion.div>
    </motion.div>
  );
};

export default PostScheduleCard;
