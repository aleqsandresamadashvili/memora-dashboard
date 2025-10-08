import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, BookOpen, MessageSquare, Clock, Star } from 'lucide-react';
import HeadlineCard from '../components/HeadlineCard';
import Card from '../components/Card';
import WeeklyCalendar from '../components/WeeklyCalendar';
import SidePanel from '../components/SidePanel';

const StudentDashboard = () => {
  const [showLessonsPopup, setShowLessonsPopup] = useState(false);
  const [lessons, setLessons] = useState([
    { id: 1, teacherName: 'Dr. Sarah Smith', subject: 'Mathematics', date: '2025-10-06', time: '3:00 PM – 4:00 PM', status: 'scheduled' },
    { id: 2, teacherName: 'Prof. Mike Johnson', subject: 'Physics', date: '2025-10-07', time: '2:00 PM – 3:30 PM', status: 'scheduled' },
    { id: 3, teacherName: 'Dr. Emma Wilson', subject: 'Chemistry', date: '2025-10-08', time: '11:00 AM – 12:00 PM', status: 'cancelled' },
    { id: 4, teacherName: 'Dr. Alex Brown', subject: 'Biology', date: '2025-10-09', time: '3:00 PM – 3:45 PM', status: 'scheduled' },
    { id: 5, teacherName: 'Dr. Sarah Smith', subject: 'Mathematics', date: '2025-10-10', time: '1:00 PM – 2:00 PM', status: 'new' },
    { id: 6, teacherName: 'Prof. Mike Johnson', subject: 'Physics', date: '2025-10-11', time: '4:00 PM – 5:00 PM', status: 'scheduled' },
  ]);

  // Mock data
  const headlineData = {
    billing: {
      title: 'Next Billing Date',
      value: 'Jan 25, 2024',
      icon: CreditCard,
      trend: null,
      trendValue: '5 lessons remaining'
    },
    lessons: {
      title: 'Total Lessons Completed',
      value: '47',
      icon: BookOpen,
      trend: 'up',
      trendValue: '+8 this month'
    },
    feedback: {
      title: 'Recent Feedback',
      value: '2 new',
      icon: MessageSquare,
      trend: null,
      trendValue: 'from teachers'
    }
  };


  const teachers = [
    { id: 1, name: 'Dr. Sarah Smith', subject: 'Mathematics', rating: 4.9, lessonsCompleted: 15 },
    { id: 2, name: 'Prof. Mike Johnson', subject: 'Physics', rating: 4.8, lessonsCompleted: 12 },
    { id: 3, name: 'Dr. Emma Wilson', subject: 'Chemistry', rating: 4.7, lessonsCompleted: 8 },
    { id: 4, name: 'Dr. Alex Brown', subject: 'Biology', rating: 4.9, lessonsCompleted: 7 },
    { id: 5, name: 'Prof. Lisa Davis', subject: 'English', rating: 4.6, lessonsCompleted: 5 },
  ];

  const upcomingLessons = [
    { time: '10:00 AM', teacher: 'Dr. Sarah Smith', subject: 'Math', duration: '60 min' },
    { time: '2:00 PM', teacher: 'Prof. Mike Johnson', subject: 'Physics', duration: '90 min' },
    { time: '4:00 PM', teacher: 'Dr. Emma Wilson', subject: 'Chemistry', duration: '60 min' },
  ];

  const teacherFeedback = [
    {
      id: 1,
      teacher: 'Dr. Sarah Smith',
      subject: 'Mathematics',
      rating: 5,
      comment: 'Excellent progress in algebra! Keep up the great work.',
      date: '2 days ago',
      unread: true
    },
    {
      id: 2,
      teacher: 'Prof. Mike Johnson',
      subject: 'Physics',
      rating: 4,
      comment: 'Good understanding of mechanics. Practice more problems.',
      date: '1 week ago',
      unread: false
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

  const handleTeacherClick = (teacher) => {
    console.log('Teacher clicked:', teacher);
    // Navigate to teacher chat or review
  };

  const handleFeedbackClick = (feedback) => {
    console.log('Feedback clicked:', feedback);
    // Mark as read or show details
  };

  const handleLessonsClick = () => {
    setShowLessonsPopup(true);
  };

  const closeLessonsPopup = () => {
    setShowLessonsPopup(false);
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
            {...headlineData.billing}
          />
          <HeadlineCard
            {...headlineData.lessons}
            onClick={handleLessonsClick}
          />
          <HeadlineCard
            {...headlineData.feedback}
          />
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
                isStudentView={true}
              />
            </motion.div>

            {/* Upcoming Lessons */}
            <motion.div variants={itemVariants}>
              <Card>
                <div className="flex items-center mb-4">
                  <Clock className="h-5 w-5 text-blue-600 mr-2" />
                  <h2 className="text-lg font-semibold text-gray-900">Upcoming Lessons</h2>
                </div>
                <div className="space-y-3">
                  {upcomingLessons.map((lesson, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="font-medium text-gray-900">{lesson.time}</p>
                          <p className="text-sm text-gray-600">{lesson.teacher} - {lesson.subject}</p>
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
            {/* Teacher List */}
            <motion.div variants={itemVariants}>
              <SidePanel
                title="Teachers"
                items={teachers}
                onItemClick={handleTeacherClick}
              />
            </motion.div>

            {/* Feedback */}
            <motion.div variants={itemVariants}>
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Feedback</h3>
                <div className="space-y-3">
                  {teacherFeedback.map((feedback) => (
                    <div
                      key={feedback.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        feedback.unread ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'
                      }`}
                      onClick={() => handleFeedbackClick(feedback)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-gray-900">{feedback.teacher}</h4>
                            <span className="text-sm text-gray-500">({feedback.subject})</span>
                          </div>
                          <div className="flex items-center space-x-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{feedback.comment}</p>
                          <p className="text-xs text-gray-500">{feedback.date}</p>
                        </div>
                        {feedback.unread && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Lessons Popup Modal */}
      {showLessonsPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Lessons by Teacher</h3>
              <button
                onClick={closeLessonsPopup}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3">
              {teachers.map((teacher) => (
                <div key={teacher.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{teacher.name}</p>
                    <p className="text-sm text-gray-600">{teacher.subject}</p>
                  </div>
                  <span className="text-sm font-medium text-blue-600">
                    {teacher.lessonsCompleted} lessons
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeLessonsPopup}
                className="btn-primary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default StudentDashboard;
