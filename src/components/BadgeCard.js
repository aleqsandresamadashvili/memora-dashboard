import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Star, Target } from 'lucide-react';
import Card from './Card';

const BadgeCard = ({ badges = [], title = "Badges & Achievements", className = '' }) => {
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  const getBadgeIcon = (type) => {
    switch (type) {
      case 'trophy': return Trophy;
      case 'star': return Star;
      case 'target': return Target;
      default: return Award;
    }
  };

  const getBadgeColor = (type) => {
    switch (type) {
      case 'trophy': return 'from-yellow-400 to-orange-500';
      case 'star': return 'from-blue-400 to-purple-500';
      case 'target': return 'from-green-400 to-emerald-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <Card className={className}>
      <div className="flex items-center mb-4">
        <Award className="h-5 w-5 text-yellow-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      </div>
      
      <motion.div 
        className="grid grid-cols-2 gap-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {badges.map((badge, index) => {
          const IconComponent = getBadgeIcon(badge.type);
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div className={`p-2 bg-gradient-to-br ${getBadgeColor(badge.type)} rounded-lg`}>
                <IconComponent className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 text-sm">{badge.name}</h4>
                <p className="text-xs text-gray-500">{badge.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Card>
  );
};

export default BadgeCard;
