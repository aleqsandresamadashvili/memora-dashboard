// Simple lesson synchronization utility
// In a real app, this would connect to a backend API

class LessonSyncManager {
  constructor() {
    this.listeners = [];
    this.lessons = new Map();
  }

  // Add a lesson
  addLesson(lesson) {
    this.lessons.set(lesson.id, lesson);
    this.notifyListeners();
  }

  // Update lesson status
  updateLessonStatus(lessonId, newStatus) {
    const lesson = this.lessons.get(lessonId);
    if (lesson) {
      lesson.status = newStatus;
      this.lessons.set(lessonId, lesson);
      this.notifyListeners();
    }
  }

  // Get all lessons
  getAllLessons() {
    return Array.from(this.lessons.values());
  }

  // Subscribe to changes
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  // Notify all listeners of changes
  notifyListeners() {
    this.listeners.forEach(callback => callback(this.getAllLessons()));
  }

  // Initialize with sample data
  initializeSampleData() {
    const sampleLessons = [
      { id: 1, studentName: 'Sarah Johnson', teacherName: 'Dr. Sarah Smith', subject: 'Mathematics', date: '2024-01-15', time: '3:00 PM – 4:00 PM', status: 'scheduled' },
      { id: 2, studentName: 'Mike Chen', teacherName: 'Prof. Mike Johnson', subject: 'Physics', date: '2024-01-15', time: '2:00 PM – 3:30 PM', status: 'scheduled' },
      { id: 3, studentName: 'Emma Wilson', teacherName: 'Dr. Emma Wilson', subject: 'Chemistry', date: '2024-01-16', time: '11:00 AM – 12:00 PM', status: 'scheduled' },
      { id: 4, studentName: 'Alex Rodriguez', teacherName: 'Dr. Alex Brown', subject: 'Biology', date: '2024-01-17', time: '3:00 PM – 3:45 PM', status: 'scheduled' },
      { id: 5, studentName: 'Lisa Brown', teacherName: 'Dr. Sarah Smith', subject: 'Mathematics', date: '2024-01-18', time: '1:00 PM – 2:00 PM', status: 'new' },
      { id: 6, studentName: 'David Kim', teacherName: 'Prof. Mike Johnson', subject: 'Physics', date: '2024-01-19', time: '10:00 AM – 11:00 AM', status: 'cancelled' },
      { id: 7, studentName: 'Sarah Johnson', teacherName: 'Dr. Sarah Smith', subject: 'Mathematics', date: '2024-01-19', time: '4:00 PM – 5:00 PM', status: 'scheduled' },
    ];

    sampleLessons.forEach(lesson => this.addLesson(lesson));
  }
}

// Create a singleton instance
const lessonSyncManager = new LessonSyncManager();
lessonSyncManager.initializeSampleData();

export default lessonSyncManager;
