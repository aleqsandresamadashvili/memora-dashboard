import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Users, Clock, UserPlus } from 'lucide-react';
import HeadlineCard from '../components/HeadlineCard';
import Card from '../components/Card';
import WeeklyCalendar from '../components/WeeklyCalendar';
import SidePanel from '../components/SidePanel';
import ChartCard from '../components/ChartCard';
import BadgeCard from '../components/BadgeCard';
import NotificationCard from '../components/NotificationCard';

const TeacherDashboard = () => {
  const [lessons, setLessons] = useState([
    { id: 1, studentName: 'Sarah Johnson', subject: 'Mathematics', date: '2025-10-06', time: '3:00 PM – 4:00 PM', status: 'scheduled' },
    { id: 2, studentName: 'Mike Chen', subject: 'Physics', date: '2025-10-06', time: '2:00 PM – 3:30 PM', status: 'scheduled' },
    { id: 3, studentName: 'Emma Wilson', subject: 'Chemistry', date: '2025-10-07', time: '11:00 AM – 12:00 PM', status: 'scheduled' },
    { id: 4, studentName: 'Alex Rodriguez', subject: 'Biology', date: '2025-10-08', time: '3:00 PM – 3:45 PM', status: 'scheduled' },
    { id: 5, studentName: 'Lisa Brown', subject: 'Mathematics', date: '2025-10-09', time: '1:00 PM – 2:00 PM', status: 'new' },
    { id: 6, studentName: 'David Kim', subject: 'Physics', date: '2025-10-10', time: '10:00 AM – 11:00 AM', status: 'cancelled' },
    { id: 7, studentName: 'Sarah Johnson', subject: 'Mathematics', date: '2025-10-11', time: '4:00 PM – 5:00 PM', status: 'scheduled' },
  ]);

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


  const students = [
    { id: 1, name: 'Sarah Johnson', lastLesson: 'Math - 2 days ago' },
    { id: 2, name: 'Mike Chen', lastLesson: 'Physics - 1 day ago' },
    { id: 3, name: 'Emma Wilson', lastLesson: 'Chemistry - 3 days ago' },
    { id: 4, name: 'Alex Rodriguez', lastLesson: 'Biology - 1 week ago' },
    { id: 5, name: 'Lisa Brown', lastLesson: 'Math - 4 days ago' },
  ];

  const notifications = [
    { 
      id: 1, 
      title: 'New Badge Earned', 
      message: 'You\'ve earned the "Consistent Teacher" badge for 30 consecutive lessons!', 
      time: '2 hours ago',
      unread: true 
    },
    { 
      id: 2, 
      title: 'Lesson Booked', 
      message: 'Sarah Johnson booked a Math lesson for tomorrow at 10:00 AM', 
      time: '4 hours ago',
      unread: true 
    },
    { 
      id: 3, 
      title: 'Student Review', 
      message: 'Mike Chen left a 5-star review for your Physics lesson', 
      time: '1 day ago',
      unread: false 
    },
  ];

  const upcomingLessons = [
    { time: '10:00 AM', student: 'Sarah Johnson', subject: 'Math', duration: '60 min' },
    { time: '2:00 PM', student: 'Mike Chen', subject: 'Physics', duration: '90 min' },
    { time: '4:00 PM', student: 'Emma Wilson', subject: 'Chemistry', duration: '60 min' },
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

  const notificationsData = [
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

  const handleLessonClick = (lesson) => {
    console.log('Lesson clicked:', lesson);
  };

  const handleLessonStatusChange = (lessonId, newStatus) => {
    console.log('Lesson status changed:', lessonId, newStatus);
    setLessons(prev => prev.map(lesson => 
      lesson.id === lessonId ? { ...lesson, status: newStatus } : lesson
    ));
  };

  const handleStudentClick = (student) => {
    console.log('Student clicked:', student);
    // Navigate to student chat or review
  };

  const handleNotificationClick = (notification) => {
    console.log('Notification clicked:', notification);
    // Mark as read or navigate to details
  };

  const handleFinancesClick = () => {
    console.log('Navigate to finances dashboard');
    // Navigate to detailed finances view
  };

  const handleAddStudent = () => {
    console.log('Add student clicked');
    // Open add student modal or navigate to add student page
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
            onClick={handleFinancesClick}
          />
          <HeadlineCard
            {...headlineData.rating}
          />
          <HeadlineCard
            {...headlineData.students}
          />
        </motion.div>

        {/* Top Actions */}
        <motion.div 
          className="flex flex-wrap gap-4 mb-8"
          variants={itemVariants}
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddStudent}
            className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <UserPlus className="h-5 w-5" />
            <span>Add Student</span>
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weekly Calendar */}
            <motion.div variants={itemVariants}>
              <WeeklyCalendar
                events={lessons}
                onLessonClick={handleLessonClick}
                onLessonStatusChange={handleLessonStatusChange}
                isStudentView={false}
              />
            </motion.div>

            {/* Next Day's Lessons */}
            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center mb-4">
                  <Clock className="h-5 w-5 text-blue-600 mr-2" />
                  <h2 className="text-lg font-semibold text-gray-900">Tomorrow's Lessons</h2>
                </div>
                <div className="space-y-3">
                  {upcomingLessons.map((lesson, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="font-medium text-gray-900">{lesson.time}</p>
                          <p className="text-sm text-gray-600">{lesson.student} - {lesson.subject}</p>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">{lesson.duration}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Right Side Panel */}
          <div className="space-y-6">
            {/* Student List */}
            <motion.div variants={itemVariants}>
              <SidePanel
                title="Students"
                items={students}
                onItemClick={handleStudentClick}
              />
            </motion.div>

            {/* Notifications */}
            <motion.div variants={itemVariants}>
              <SidePanel
                title="Notifications"
                items={notifications}
                onItemClick={handleNotificationClick}
                showNotifications={true}
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Section - Charts, Notifications & Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Left Side - Charts */}
          <div className="space-y-8">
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
          <div className="space-y-8">
            <motion.div variants={itemVariants}>
              <NotificationCard
                notifications={notificationsData}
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

export default TeacherDashboard;
