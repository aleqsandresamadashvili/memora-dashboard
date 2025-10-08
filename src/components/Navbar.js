import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, User, Settings, Bell, UserCircle } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="gradient-bg shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-white mr-3" />
            <span className="text-white text-xl font-bold">Memora</span>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-8">
            <button
              onClick={() => navigate('/teacher')}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/teacher')
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-white hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <User className="h-4 w-4 mr-2" />
              Teacher Dashboard
            </button>
            <button
              onClick={() => navigate('/student')}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/student')
                  ? 'bg-white bg-opacity-20 text-white'
                  : 'text-white hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Student Dashboard
            </button>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <button className="text-white hover:bg-white hover:bg-opacity-10 p-2 rounded-md transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
            </button>
            <button className="text-white hover:bg-white hover:bg-opacity-10 p-2 rounded-md transition-colors">
              <Settings className="h-5 w-5" />
            </button>
            <button className="text-white hover:bg-white hover:bg-opacity-10 p-2 rounded-md transition-colors">
              <UserCircle className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
