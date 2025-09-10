import React from 'react';
import { motion } from 'framer-motion';

interface PerformanceSummaryProps {
  totalFollowers: number;
  followerGrowth: number;
  averageEngagement: number;
  totalReach: number;
  reachGrowth: number;
}

const PerformanceSummary: React.FC<PerformanceSummaryProps> = ({
  totalFollowers,
  followerGrowth,
  averageEngagement,
  totalReach,
  reachGrowth
}) => {
  const stats = [
    {
      title: 'Abonnés totaux',
      value: totalFollowers >= 1000 ? `${(totalFollowers / 1000).toFixed(1)}k` : totalFollowers,
      change: followerGrowth,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      )
    },
    {
      title: 'Engagement moyen',
      value: `${averageEngagement}%`,
      change: 1.2,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
      )
    },
    {
      title: 'Portée totale',
      value: totalReach >= 1000 ? `${(totalReach / 1000).toFixed(1)}k` : totalReach,
      change: reachGrowth,
      icon: (
        <>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </>
      )
    },
    {
      title: 'Publications totales',
      value: '43',
      change: 8.5,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      )
    }
  ];

  // Utilisons une approche plus simple pour l'animation

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="bg-white rounded-xl shadow-md p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.5, 
            delay: index * 0.1,
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
        >
          <div className="flex items-center mb-3">
            <div className="rounded-full p-2 bg-indigo-100">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {stat.icon}
              </svg>
            </div>
            <h3 className="ml-3 text-sm font-medium text-gray-500">{stat.title}</h3>
          </div>
          
          <div className="flex items-baseline justify-between">
            <motion.span 
              className="text-2xl font-bold text-gray-900"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
            >
              {stat.value}
            </motion.span>
            <div className={`flex items-center text-xs font-medium ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              <svg 
                className="w-3 h-3 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={stat.change >= 0 ? "M5 10l7-7m0 0l7 7m-7-7v18" : "M19 14l-7 7m0 0l-7-7m7 7V3"}
                />
              </svg>
              {Math.abs(stat.change)}%
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default PerformanceSummary;
