import React from 'react';
import { motion } from 'framer-motion';

const QuickActionButton = ({ 
  icon: Icon, 
  label, 
  onClick, 
  variant = 'primary',
  className = ''
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700',
    secondary: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white hover:from-yellow-600 hover:to-orange-700'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        flex items-center space-x-2 px-4 py-3 rounded-xl font-medium
        transition-all duration-200 shadow-sm hover:shadow-md
        ${variants[variant]} ${className}
      `}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </motion.button>
  );
};

export default QuickActionButton;
