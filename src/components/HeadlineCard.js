import React from 'react';
import Card from './Card';

const HeadlineCard = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendValue, 
  onClick,
  className = ''
}) => {
  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-500';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return '↗';
    if (trend === 'down') return '↘';
    return '';
  };

  return (
    <Card 
      onClick={onClick}
      className={`text-center ${className}`}
      padding="p-4"
    >
      <div className="flex items-center justify-center mb-3">
        <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
      </div>
      
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      
      <div className="text-2xl font-bold text-gray-900 mb-2">{value}</div>
      
      {trend && (
        <div className={`text-sm font-medium ${getTrendColor()}`}>
          <span className="mr-1">{getTrendIcon()}</span>
          {trendValue}
        </div>
      )}
    </Card>
  );
};

export default HeadlineCard;
