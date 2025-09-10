import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AnalyticsType } from '../data/socialData';

interface AnalyticsCardProps {
  data: AnalyticsType;
  title: string;
  activeMetric: 'followers' | 'engagement' | 'reach';
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ data, title, activeMetric }) => {
  const getColor = (platform: string) => {
    switch (platform) {
      case 'facebook':
        return '#4267B2';
      case 'twitter':
        return '#1DA1F2';
      case 'instagram':
        return '#E1306C';
      case 'linkedin':
        return '#0077B5';
      default:
        return '#4CAF50';
    }
  };

  const color = getColor(data.platform);

  const chartData = data.dates.map((date, index) => ({
    date,
    value: data[activeMetric][index],
  }));

  const metricLabel = {
    followers: 'Abonnés',
    engagement: 'Engagement (%)',
    reach: 'Portée'
  };

  const formatValue = (value: number) => {
    if (activeMetric === 'engagement') {
      return `${value}%`;
    }
    return value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value;
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
      } 
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${color}30` }}
          >
            <svg className="w-5 h-5" fill="none" stroke={color} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {data.platform === 'facebook' && (
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              )}
              {data.platform === 'twitter' && (
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              )}
              {data.platform === 'instagram' && (
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 6.5v11a1 1 0 001 1h11a1 1 0 001-1v-11a1 1 0 00-1-1h-11a1 1 0 00-1 1z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              )}
              {data.platform === 'linkedin' && (
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              )}
            </svg>
          </div>
        </div>

        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-sm text-gray-500">{metricLabel[activeMetric]}</p>
            <motion.p 
              className="text-2xl font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={`${data.platform}-${activeMetric}`}
            >
              {formatValue(data[activeMetric][data[activeMetric].length - 1])}
            </motion.p>
            
            {activeMetric === 'followers' && (
              <div className="flex items-center mt-1">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span className="text-xs text-green-500 ml-1">
                  +{data.followers[data.followers.length - 1] - data.followers[data.followers.length - 2]}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id={`gradient-${data.platform}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10 }} 
              />
              <YAxis hide domain={['auto', 'auto']} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                  padding: '8px 12px' 
                }}
                labelStyle={{ fontSize: 12, fontWeight: 600, color: '#333' }}
                itemStyle={{ fontSize: 12, color: color, fontWeight: 500 }}
                formatter={(value: any) => [formatValue(value), metricLabel[activeMetric]]}
                labelFormatter={(label) => `${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={color} 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6, stroke: color, strokeWidth: 2, fill: 'white' }}
                fillOpacity={1}
                fill={`url(#gradient-${data.platform})`}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalyticsCard;
