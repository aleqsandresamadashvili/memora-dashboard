import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, User } from 'lucide-react';
import Card from './Card';

const FeedbackList = ({ feedbacks = [], title = "Recent Feedbacks", className = '' }) => {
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

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <Card className={className}>
      <div className="flex items-center mb-4">
        <MessageSquare className="h-5 w-5 text-green-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      </div>
      
      <motion.div 
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {feedbacks.map((feedback, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`p-3 rounded-lg cursor-pointer transition-colors ${
              feedback.unread ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                <User className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-gray-900">{feedback.student}</h4>
                  <div className="flex items-center space-x-1">
                    {renderStars(feedback.rating)}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{feedback.comment}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{feedback.date}</span>
                  {feedback.unread && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Card>
  );
};

export default FeedbackList;
