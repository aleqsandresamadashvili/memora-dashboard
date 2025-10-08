import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Plus, 
  MessageSquare, 
  UserPlus,
  BookOpen,
  MessageCircle,
  Star
} from 'lucide-react';

import HeadlineCard from '../components/HeadlineCard';
import Card from '../components/Card';
import Calendar from '../components/Calendar';
import SidePanel from '../components/SidePanel';
import QuickActionButton from '../components/QuickActionButton';
import LessonList from '../components/LessonList';
import FeedbackList from '../components/FeedbackList';
import ChartCard from '../components/ChartCard';
import BadgeCard from '../components/BadgeCard';
import NotificationCard from '../components/NotificationCard';

const EnhancedTeacherDashboard = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Mock data
  const headlineData = {
    finances: {
      title: 'Finances this month',
      value: '$2,450',
      icon: DollarSign,
      trend: 'up',
      trendValue: '+12% from last month'
    },
    rating: {
      title: 'Rating',
      value: '4.8',
      icon: TrendingUp,
      trend: 'up',
      trendValue: '+0.2 from last month'
    },
    students: {
      title: 'Active Students',
      value: '24',
      icon: Users,
      trend: 'up',
      trendValue: '+3 this month'
    }
  };

  const quickActions = [
    { icon: Plus, label: 'Create Lesson', variant: 'primary' },
    { icon: MessageSquare, label: 'Send Review', variant: 'secondary' },
    { icon: UserPlus, label: 'Add Student', variant: 'success' }
  ];

  const calendarEvents = [
    { date: '2024-01-15', type: 'lesson', title: 'Math with Sarah', time: '10:00 AM' },
    { date: '2024-01-15', type: 'lesson', title: 'Physics with Mike', time: '2:00 PM' },
    { date: '2024-01-16', type: 'lesson', title: 'Chemistry with Emma', time: '11:00 AM' },
    { date: '2024-01-17', type: 'lesson', title: 'Biology with Alex', time: '3:00 PM' },
    { date: '2024-01-18', type: 'free', title: 'Free slot', time: '1:00 PM' },
    { date: '2024-01-19', type: 'lesson', title: 'Math with Sarah', time: '10:00 AM' },
  ];

  const students = [
    { id: 1, name: 'Sarah Johnson', lastLesson: 'Math - 2 days ago' },
    { id: 2, name: 'Mike Chen', lastLesson: 'Physics - 1 day ago' },
    { id: 3, name: 'Emma Wilson', lastLesson: 'Chemistry - 3 days ago' },
    { id: 4, name: 'Alex Rodriguez', lastLesson: 'Biology - 1 week ago' },
    { id: 5, name: 'Lisa Brown', lastLesson: 'Math - 4 days ago' },
  ];

  const upcomingLessons = [
    { time: '10:00 AM', student: 'Sarah Johnson', subject: 'Math', duration: '60 min' },
    { time: '2:00 PM', student: 'Mike Chen', subject: 'Physics', duration: '90 min' },
    { time: '4:00 PM', student: 'Emma Wilson', subject: 'Chemistry', duration: '60 min' },
    { time: '6:00 PM', student: 'Alex Rodriguez', subject: 'Biology', duration: '45 min' },
  ];

  const recentFeedbacks = [
    {
      id: 1,
      student: 'Sarah Johnson',
      rating: 5,
      comment: 'Excellent teaching! The math concepts are now crystal clear.',
      date: '2 days ago',
      unread: true
    },
    {
      id: 2,
      student: 'Mike Chen',
      rating: 4,
      comment: 'Great physics explanations. Could use more practice problems.',
      date: '1 week ago',
      unread: false
    },
    {
      id: 3,
      student: 'Emma Wilson',
      rating: 5,
      comment: 'Amazing chemistry teacher! Love the interactive approach.',
      date: '1 week ago',
      unread: false
    }
  ];

  const earningsData = [
    { name: 'Week 1', value: 1200 },
    { name: 'Week 2', value: 1900 },
    { name: 'Week 3', value: 2100 },
    { name: 'Week 4', value: 2450 },
  ];

  const ratingData = [
    { name: '5★', value: 75 },
    { name: '4★', value: 20 },
    { name: '3★', value: 5 },
  ];

  const badges = [
    { name: '100 Lessons', description: 'Taught 100+ lessons', type: 'trophy' },
    { name: 'Top Rated', description: '4.8+ average rating', type: 'star' },
    { name: 'Consistent', description: '30 days streak', type: 'target' },
    { name: 'Popular', description: '50+ students', type: 'award' },
  ];

  const notifications = [
    {
      id: 1,
      type: 'lesson',
      title: 'New Lesson Booked',
      message: 'Sarah Johnson booked a Math lesson for tomorrow at 10:00 AM',
      time: '2 hours ago',
      unread: true,
      status: 'new'
    },
    {
      id: 2,
      type: 'badge',
      title: 'New Badge Earned',
      message: 'You\'ve earned the "Consistent Teacher" badge for 30 consecutive lessons!',
      time: '4 hours ago',
      unread: true,
      status: 'info'
    },
    {
      id: 3,
      type: 'review',
      title: 'New Review',
      message: 'Mike Chen left a 5-star review for your Physics lesson',
      time: '1 day ago',
      unread: false,
      status: 'new'
    }
  ];

  const handleDateClick = (date, event) => {
    setSelectedDate({ date, event });
  };

  const handleStudentClick = (student) => {
    console.log('Student clicked:', student);
  };

  const handleFeedbackClick = (review) => {
    console.log('Review clicked:', review);
  };

  const handleNotificationClick = (notification) => {
    console.log('Notification clicked:', notification);
  };

  const handleQuickAction = (action) => {
    console.log('Quick action:', action);
  };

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
    <motion.div 
      className="min-h-screen bg-gray-50"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Headline Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          variants={itemVariants}
        >
          <HeadlineCard
            {...headlineData.finances}
          />
          <HeadlineCard
            {...headlineData.rating}
          />
          <HeadlineCard
            {...headlineData.students}
          />
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          className="flex flex-wrap gap-4 mb-8"
          variants={itemVariants}
        >
          {quickActions.map((action, index) => (
            <QuickActionButton
              key={index}
              {...action}
              onClick={() => handleQuickAction(action.label)}
            />
          ))}
        </motion.div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Side - Calendar & Lessons */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div variants={itemVariants}>
              <Calendar
                events={calendarEvents}
                onDateClick={handleDateClick}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <LessonList
                lessons={upcomingLessons}
                title="Upcoming Lessons"
              />
            </motion.div>
          </div>

          {/* Right Side - Students & Reviews */}
          <div className="space-y-6">
            <motion.div variants={itemVariants}>
              <SidePanel
                title="Students"
                items={students}
                onItemClick={handleStudentClick}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <FeedbackList
                feedbacks={recentFeedbacks}
                title="Recent Reviews"
                onItemClick={handleFeedbackClick}
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Charts */}
          <div className="space-y-6">
            <motion.div variants={itemVariants}>
              <ChartCard
                title="Earnings Trend"
                type="line"
                data={earningsData}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <ChartCard
                title="Rating Breakdown"
                type="pie"
                data={ratingData}
                colors={['#10b981', '#f59e0b', '#ef4444']}
              />
            </motion.div>
          </div>

          {/* Right Side - Notifications & Badges */}
          <div className="space-y-6">
            <motion.div variants={itemVariants}>
              <NotificationCard
                notifications={notifications}
                title="Notifications"
                onItemClick={handleNotificationClick}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <BadgeCard
                badges={badges}
                title="Badges & Achievements"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EnhancedTeacherDashboard;
