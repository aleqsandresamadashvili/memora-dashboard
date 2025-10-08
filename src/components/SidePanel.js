import React from 'react';
import Card from './Card';
import { MessageCircle, Star, Eye, Bell, FileText } from 'lucide-react';

const SidePanel = ({ 
  title, 
  items = [], 
  onItemClick,
  showNotifications = false,
  className = ''
}) => {
  const renderStudentItem = (student) => (
    <div
      key={student.id}
      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
      onClick={() => onItemClick && onItemClick(student)}
    >
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
          {student.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-medium text-gray-900">{student.name}</h4>
          <p className="text-sm text-gray-500">{student.lastLesson || 'No recent lessons'}</p>
        </div>
      </div>
      <div className="flex space-x-2">
        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <MessageCircle className="h-4 w-4 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <FileText className="h-4 w-4 text-gray-600" />
        </button>
      </div>
    </div>
  );

  const renderTeacherItem = (teacher) => (
    <div
      key={teacher.id}
      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
      onClick={() => onItemClick && onItemClick(teacher)}
    >
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
          {teacher.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-medium text-gray-900">{teacher.name}</h4>
          <p className="text-sm text-gray-500">{teacher.subject} • {teacher.rating}⭐</p>
        </div>
      </div>
      <div className="flex space-x-2">
        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <MessageCircle className="h-4 w-4 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <Star className="h-4 w-4 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <Eye className="h-4 w-4 text-gray-600" />
        </button>
      </div>
    </div>
  );

  const renderNotificationItem = (notification) => (
    <div
      key={notification.id}
      className={`p-3 rounded-lg cursor-pointer transition-colors ${
        notification.unread ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'
      }`}
      onClick={() => onItemClick && onItemClick(notification)}
    >
      <div className="flex items-start space-x-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Bell className="h-4 w-4 text-blue-600" />
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-gray-900">{notification.title}</h4>
          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
          <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
        </div>
        {notification.unread && (
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
        )}
      </div>
    </div>
  );

  const renderItem = (item) => {
    if (showNotifications) {
      return renderNotificationItem(item);
    }
    
    // Determine if it's a teacher or student based on available properties
    if (item.subject || item.rating) {
      return renderTeacherItem(item);
    }
    
    return renderStudentItem(item);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="space-y-2">
          {items.map(renderItem)}
        </div>
      </Card>
    </div>
  );
};

export default SidePanel;
