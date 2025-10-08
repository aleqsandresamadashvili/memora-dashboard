import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  onClick, 
  hover = true,
  padding = 'p-6'
}) => {
  const baseClasses = 'bg-white rounded-xl shadow-card';
  const hoverClasses = hover ? 'card-hover cursor-pointer' : '';
  const clickableClasses = onClick ? 'cursor-pointer' : '';
  
  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${clickableClasses} ${padding} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
