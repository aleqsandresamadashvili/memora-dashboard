import React from 'react';
import { motion } from 'framer-motion';
import { Clock, User, BookOpen } from 'lucide-react';
import Card from './Card';

const LessonList = ({ lessons = [], title = "Upcoming Lessons", className = '' }) => {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Card className={className}>
      <div className="flex items-center mb-4">
        <Clock className="h-5 w-5 text-blue-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      </div>
      
      <motion.div 
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {lessons.map((lesson, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <p className="font-medium text-gray-900">{lesson.time}</p>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User className="h-3 w-3" />
                  <span>{lesson.student}</span>
                  <BookOpen className="h-3 w-3 ml-2" />
                  <span>{lesson.subject}</span>
                </div>
              </div>
            </div>
            <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full">
              {lesson.duration}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </Card>
  );
};

export default LessonList;
