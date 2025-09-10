import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import PerformanceSummary from '../components/PerformanceSummary';
import AnalyticsCard from '../components/AnalyticsCard';
import PostScheduleCard from '../components/PostScheduleCard';
import NotificationCard from '../components/NotificationCard';
import { mockPosts, mockAnalytics, mockNotifications, overallPerformance } from '../data/socialData';

const Dashboard: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 768);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(!isMobile);
  const [activeMetric, setActiveMetric] = useState<'followers' | 'engagement' | 'reach'>('followers');
  const [unreadNotifications, setUnreadNotifications] = useState<number>(0);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile && !sidebarOpen) setSidebarOpen(true);
      if (mobile && sidebarOpen) setSidebarOpen(false);
    };

    window.addEventListener('resize', handleResize);
    
    // Calculer le nombre de notifications non lues
    const unreadCount = mockNotifications.filter(notification => !notification.isRead).length;
    setUnreadNotifications(unreadCount);

    return () => window.removeEventListener('resize', handleResize);
  }, [sidebarOpen]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleMetricChange = (metric: 'followers' | 'engagement' | 'reach') => {
    setActiveMetric(metric);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header 
        notifications={unreadNotifications} 
        toggleSidebar={toggleSidebar} 
        isMobile={isMobile} 
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          isOpen={sidebarOpen} 
          toggleSidebar={toggleSidebar} 
          isMobile={isMobile} 
        />
        
        <main 
          className={`flex-1 overflow-y-auto p-4 md:p-6 transition-all ${sidebarOpen && !isMobile ? 'ml-64' : ''}`}
        >
          <motion.div
            className="max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Section: Titre du tableau de bord */}
            <motion.div 
              className="mb-6"
              variants={itemVariants}
            >
              <h1 className="text-2xl font-bold text-gray-800">Tableau de bord</h1>
              <p className="text-gray-600">Bienvenue à votre gestionnaire de réseaux sociaux</p>
            </motion.div>

            {/* Section: Performance summary */}
            <motion.div 
              className="mb-8"
              variants={itemVariants}
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Performance globale</h2>
              <PerformanceSummary 
                totalFollowers={overallPerformance.totalFollowers}
                followerGrowth={overallPerformance.followerGrowth}
                averageEngagement={overallPerformance.averageEngagement}
                totalReach={overallPerformance.totalReach}
                reachGrowth={overallPerformance.reachGrowth}
              />
            </motion.div>

            {/* Section: Analytics */}
            <motion.div 
              className="mb-8"
              variants={itemVariants}
            >
              <div className="flex flex-wrap items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Analytiques par plateforme</h2>
                <div className="flex space-x-2 bg-white rounded-lg shadow-sm p-1 mt-2 sm:mt-0">
                  <button 
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeMetric === 'followers' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleMetricChange('followers')}
                  >
                    Abonnés
                  </button>
                  <button 
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeMetric === 'engagement' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleMetricChange('engagement')}
                  >
                    Engagement
                  </button>
                  <button 
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeMetric === 'reach' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleMetricChange('reach')}
                  >
                    Portée
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {mockAnalytics.map((data, index) => (
                  <AnalyticsCard 
                    key={index}
                    data={data}
                    title={data.platform.charAt(0).toUpperCase() + data.platform.slice(1)}
                    activeMetric={activeMetric}
                  />
                ))}
              </div>
            </motion.div>

            {/* Section: Posts programmés et Notifications */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Posts programmés */}
              <motion.div 
                className="lg:col-span-2"
                variants={itemVariants}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">Publications prévues</h2>
                  <button className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Nouvelle publication
                  </button>
                </div>
                <div className="space-y-4">
                  {mockPosts
                    .filter(post => post.status !== 'draft')
                    .slice(0, 3)
                    .map(post => (
                      <PostScheduleCard key={post.id} post={post} />
                    ))
                  }
                </div>
              </motion.div>

              {/* Notifications */}
              <motion.div variants={itemVariants}>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">Notifications récentes</h2>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Tout voir
                  </button>
                </div>
                <div className="space-y-3">
                  {mockNotifications.slice(0, 4).map(notification => (
                    <NotificationCard key={notification.id} notification={notification} />
                  ))}
                </div>
              </motion.div>
            </div>

          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
