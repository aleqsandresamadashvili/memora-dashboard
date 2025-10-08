# Memora Dashboard

A modern, responsive web dashboard for teachers and students inspired by Klassboard design. Built with React and TailwindCSS.

## Features

### Teacher Dashboard
- **Headline Cards**: Finances, Rating, Active Students with trend indicators
- **Interactive Calendar**: Shows booked lessons and free slots
- **Student Management**: List of students with chat and feedback options
- **Notifications**: New badges, lesson bookings, and student feedback
- **Upcoming Lessons**: Next day's scheduled lessons

### Student Dashboard
- **Billing Information**: Next payment date and remaining lessons
- **Lesson Tracking**: Total completed lessons with teacher breakdown
- **Teacher Feedback**: Recent feedback with unread indicators
- **Teacher List**: Available teachers with ratings and interaction options
- **Calendar**: Lesson tracking with absence monitoring

## Design Features
- Clean, bright, and minimal design
- Gradient navigation bar (blue-purple tones)
- Rounded cards with soft shadows
- Responsive grid-based layout
- Intuitive user interface
- Modern typography with clear hierarchy

## Tech Stack
- React 18
- TailwindCSS
- React Router
- Lucide React (icons)
- Modern CSS with gradients and animations

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Card.js              # Reusable card component
│   ├── HeadlineCard.js      # Headline metric cards
│   ├── Calendar.js          # Interactive calendar
│   ├── SidePanel.js         # Side panel for lists
│   └── Navbar.js            # Top navigation
├── pages/
│   ├── TeacherDashboard.js  # Teacher dashboard page
│   └── StudentDashboard.js  # Student dashboard page
├── App.js                   # Main app with routing
├── index.js                 # App entry point
└── index.css                # Global styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Customization

The dashboard uses TailwindCSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Global styles in `src/index.css`
- Component styles using Tailwind classes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
