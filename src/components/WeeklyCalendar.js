import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, User, X, BookOpen, Calculator, Atom, FlaskConical, Leaf } from 'lucide-react';
import Card from './Card';

const WeeklyCalendar = ({ 
  events = [], 
  onLessonClick, 
  onLessonStatusChange,
  className = '',
  isStudentView = false
}) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const shortDayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Subject icons mapping
  const getSubjectIcon = (subject) => {
    const iconMap = {
      'Mathematics': Calculator,
      'Math': Calculator,
      'Physics': Atom,
      'Chemistry': FlaskConical,
      'Biology': Leaf,
      'default': BookOpen
    };
    return iconMap[subject] || iconMap.default;
  };

  // Get the start and end of the current week
  const getWeekDates = (date) => {
    const start = new Date(date);
    const day = start.getDay();
    const diff = start.getDate() - day;
    start.setDate(diff);
    
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const dayDate = new Date(start);
      dayDate.setDate(start.getDate() + i);
      weekDates.push(dayDate);
    }
    return weekDates;
  };

  const navigateWeek = (direction) => {
    setCurrentWeek(prev => {
      const newDate = new Date(prev);
      newDate.setDate(prev.getDate() + (direction * 7));
      return newDate;
    });
  };

  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toISOString().split('T')[0] === dateStr;
    });
  };

  const handleLessonClick = (lesson) => {
    setSelectedLesson(lesson);
    setShowModal(true);
    if (onLessonClick) {
      onLessonClick(lesson);
    }
  };

  const handleCantAttend = () => {
    if (selectedLesson && onLessonStatusChange) {
      onLessonStatusChange(selectedLesson.id, 'cancelled');
    }
    setShowModal(false);
    setSelectedLesson(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedLesson(null);
  };

  const weekDates = getWeekDates(currentWeek);

  const getLessonCardStyle = (lesson) => {
    const baseStyle = 'border transition-all duration-200 cursor-pointer h-28 flex flex-col justify-between p-3 rounded-lg hover:shadow-sm hover:border-gray-300';
    
    if (lesson.status === 'cancelled') {
      return `${baseStyle} bg-red-50 border-red-300 text-red-700`;
    }
    if (lesson.status === 'new') {
      return `${baseStyle} bg-blue-50 border-blue-300`;
    }
    return `${baseStyle} bg-white border-gray-200`;
  };

  const getSubjectIconColor = (lesson) => {
    if (lesson.status === 'cancelled') {
      return 'text-red-600';
    }
    if (lesson.status === 'new') {
      return 'text-blue-600';
    }
    return 'text-gray-600';
  };

  return (
    <>
      <Card className={className}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Week of {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </h2>
          <div className="flex space-x-2">
            <button
              onClick={() => navigateWeek(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => navigateWeek(1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {weekDates.map((date, index) => {
            const dayEvents = getEventsForDate(date);
            const isToday = date.toDateString() === new Date().toDateString();
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="min-h-[300px] relative"
              >
                {/* Day Header */}
                <div className={`text-center mb-4 ${isToday ? 'text-blue-600 font-semibold' : 'text-gray-600'}`}>
                  <div className="text-sm font-medium">{shortDayNames[index]}</div>
                  <div className={`text-lg ${isToday ? 'bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center mx-auto' : ''}`}>
                    {date.getDate()}
                  </div>
                </div>
                
                {/* Vertical divider line */}
                {index < 6 && (
                  <div className="absolute top-0 right-0 w-px h-full bg-gray-200"></div>
                )}

                {/* Day Events */}
                <div className="space-y-3 px-1">
                  {dayEvents.length === 0 ? (
                    <div className="text-center text-gray-400 text-sm py-12 flex flex-col items-center">
                      <BookOpen className="h-6 w-6 mb-2 opacity-50" />
                      <span>No lessons</span>
                    </div>
                  ) : (
                    dayEvents.map((lesson, lessonIndex) => {
                      const SubjectIcon = getSubjectIcon(lesson.subject);
                      
                      return (
                        <motion.div
                          key={lessonIndex}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: lessonIndex * 0.1, duration: 0.3 }}
                          className={`
                            w-full relative overflow-hidden
                            ${getLessonCardStyle(lesson)}
                          `}
                          onClick={() => handleLessonClick(lesson)}
                        >
                          {/* Main content with proper spacing */}
                          <div className="flex flex-col justify-between h-full gap-1">
                            {/* Top: Subject icon and name */}
                            <div className="flex items-center space-x-1.5">
                              <SubjectIcon className={`h-3 w-3 ${getSubjectIconColor(lesson)} flex-shrink-0`} />
                              <span className="text-xs font-medium truncate">
                                {lesson.subject}
                              </span>
                            </div>
                            
                            {/* Middle: Time (bold) */}
                            <div className="flex items-center">
                              <span className="text-sm font-semibold truncate">
                                {lesson.time}
                              </span>
                            </div>
                            
                            {/* Bottom: Student/Teacher name */}
                            <div className="flex items-center space-x-1">
                              <User className="h-3 w-3 flex-shrink-0 opacity-60" />
                              <span className="text-xs truncate opacity-80">
                                {isStudentView ? lesson.teacherName : lesson.studentName}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <span className="text-gray-600 font-medium">Regular</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600 font-medium">New</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-gray-600 font-medium">Cancelled</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Lesson Modal */}
      <AnimatePresence>
        {showModal && selectedLesson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Lesson Details</h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-blue-100 rounded-xl">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{selectedLesson.time}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(selectedLesson.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-green-100 rounded-xl">
                    <User className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">
                      {isStudentView ? selectedLesson.teacherName : selectedLesson.studentName}
                    </p>
                    <p className="text-sm text-gray-600">{selectedLesson.subject}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-purple-100 rounded-xl">
                    {React.createElement(getSubjectIcon(selectedLesson.subject), { className: "h-6 w-6 text-purple-600" })}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{selectedLesson.subject}</p>
                    <p className="text-sm text-gray-600">Subject</p>
                  </div>
                </div>
              </div>

              {selectedLesson.status !== 'cancelled' && (
                <div className="mt-8 flex space-x-4">
                  <button
                    onClick={handleCantAttend}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-xl transition-all duration-200 font-semibold shadow-sm hover:shadow-md transform hover:scale-105"
                  >
                    Can't Attend
                  </button>
                  <button
                    onClick={closeModal}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-xl transition-all duration-200 font-semibold border border-gray-200 hover:border-gray-300"
                  >
                    Close
                  </button>
                </div>
              )}

              {selectedLesson.status === 'cancelled' && (
                <div className="mt-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800 font-medium">This lesson has been cancelled</p>
                    <p className="text-red-600 text-sm mt-1">Contact your {isStudentView ? 'teacher' : 'student'} for rescheduling</p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default WeeklyCalendar;
