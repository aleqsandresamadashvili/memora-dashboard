import React from 'react';
import { motion } from 'framer-motion';
import { Bell, BookOpen, Award, MessageSquare, AlertCircle } from 'lucide-react';
import Card from './Card';

const NotificationCard = ({ notifications = [], title = "Notifications", className = '' }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'lesson': return BookOpen;
      case 'badge': return Award;
      case 'feedback': return MessageSquare;
      case 'alert': return AlertCircle;
      default: return Bell;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'lesson': return 'text-blue-600 bg-blue-100';
      case 'badge': return 'text-yellow-600 bg-yellow-100';
      case 'feedback': return 'text-green-600 bg-green-100';
      case 'alert': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-green-500';
      case 'info': return 'bg-blue-500';
      case 'warning': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card className={className}>
      <div className="flex items-center mb-4">
        <Bell className="h-5 w-5 text-purple-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      </div>
      
      <motion.div 
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {notifications.map((notification, index) => {
          const IconComponent = getNotificationIcon(notification.type);
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                notification.unread ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${getNotificationColor(notification.type)}`}>
                  <IconComponent className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900 text-sm">{notification.title}</h4>
                    <div className="flex items-center space-x-2">
                      {notification.unread && (
                        <div className={`w-2 h-2 ${getStatusColor(notification.status)} rounded-full`}></div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Card>
  );
};

export default NotificationCard;
