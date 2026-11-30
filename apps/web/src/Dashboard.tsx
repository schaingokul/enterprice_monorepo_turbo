// import React, { useState } from 'react';
// import {
//   Search,
//   Bell,
//   Settings,
//   Grid,
//   Bookmark,
//   Video,
//   Heart,
//   Calendar as CalendarIcon,
//   HelpCircle,
//   LogOut,
//   ChevronRight,
//   ChevronLeft,
//   Play,
//   Pause,
//   RotateCcw,
//   Sparkles,
//   Sun,
//   Moon,
//   MoreVertical,
//   MoreHorizontal,
//   Clock,
//   ThumbsUp,
//   MessageSquare,
//   Share2,
//   GraduationCap,
//   Sliders,
//   Download,
//   Plus
// } from 'lucide-react';
// import './Dashboard.css';
// import './Dashboard2.css';
// import './DashboardProgress.css';
// import './DashboardBottomCard.css';
// import './DashboardRight.css';

// export default function Dashboard() {
//   const [activeTab, setActiveTab] = useState('UI/UX Design');
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [activeNav, setActiveNav] = useState('home');
//   const [darkMode, setDarkMode] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(15);

//   return (
//     <div className="dashboard-container">
//       {/* ================= LEFT SIDEBAR ================= */}
//       <aside className="sidebar">
//         <div className="sidebar-menu">
//           {/* Logo */}
//           <div className="sidebar-menu-item">
//             <div className="sidebar-button">
//               <GraduationCap  className="icon-size"/>
//             </div>
//             <span className="mobile-title">Quest</span>
//           </div>

//           {/* Upper Nav Pill Container */}
//           <div className="sidebar-toggle">
//             <button
//                 onClick={() => setActiveNav('home')}
//                 className={`home-nav-button ${
//                     activeNav === 'home' ? 'active' : 'inactive'
//                 }`}
//                 >
//               <Grid className="grid-icon" />
//             </button>
//             <button
//               onClick={() => setActiveNav('bookmark')}
//               className={`home-nav-button ${
//                 activeNav === 'bookmark' ? 'active' : 'inactive'
//               }`}
//             >
//               <Bookmark className="bookmark-icon" />
//             </button>
//             <button
//               onClick={() => setActiveNav('courses')}
//               className={`home-nav-button ${
//                 activeNav === 'courses' ?  'active' : 'inactive'
//               }`}
//             >
//               <Video className="video-icon" />
//             </button>
//             <button
//               onClick={() => setActiveNav('favorites')}
//               className={`home-nav-button ${
//                 activeNav === 'favorites' ?  'active' : 'inactive'
//               }`}
//             >
//               <Heart className="heart-icon" />
//             </button>
//             <button
//               onClick={() => setActiveNav('calendar')}
//               className={`home-nav-button ${
//                 activeNav === 'calendar' ?  'active' : 'inactive'
//               }`}
//             >
//               <CalendarIcon className="calendar-icon" />
//             </button>
//           </div>

//           {/* Divider */}
//           <div className="sidebar-divider" />

//           {/* Lower Nav Group */}
//           <div className="sidebar-actions">
//             <button className="first-sidebar-icon-button">
//               <MessageSquare className="message-icon" />
//             </button>
//             <button className="middle-sidebar-icon-button">
//               <Bell className="bell-icon" />
//               <span className="notification-dot"/>
//             </button>
//             <button className="lower-sidebar-icon-button">
//               <Settings className="settings-icon" />
//             </button>
//           </div>
//         </div>

//         {/* User Profile */}
//         <div className="user-profile-sidebar-footer-actions">
//           <button className="user-profile-mobile-menu-button">
//             <LogOut className="logout-icon" />
//           </button>
//           <div className="profile-avatar">
//             <img
//               src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
//               alt="Mithun Ray Profile"
//               className="profile-avatar-image"
//             />
//             <span className="profile-online-indicator"></span>
//           </div>
//         </div>
//       </aside>

//       {/* ================= MAIN CONTENT AREA ================= */}
//       <main className="main-content-area">
//         {/* TOP BAR NAVIGATION */}
//         <header className="top-bar-header-content">
//           {/* Search & Filter Chips Bar */}
//           <div className="search-filter-container">
//             <div className="sub-search-container">
//               <input
//                 type="text"
//                 placeholder="Search anything..."
//                 className="search-filter-input"
//               />
//               <Search className="search-filter-icon"/>
//             </div>

//             {/* Chips */}
//             <div className="filter-chips-tabs">
//               <button
//                 onClick={() => setActiveTab('UI/UX Design')}
//                 className={`filter-chips-tab ${
//                   activeTab === 'UI/UX Design'
//                     ?  'active' : 'inactive'
//                 }`}
//               >
//                 <Sliders className="sliders-chips-icon"/>
//                 UI/UX Design
//               </button>
//               <button
//                 onClick={() => setActiveTab('Illustration')}
//                 className={`filter-tab-illustration ${
//                   activeTab === 'Illustration'
//                     ?  'active' : 'inactive'
//                 }`}
//               >
//                 Illustration
//               </button>
//               <button
//                 onClick={() => setActiveTab('Typography')}
//                 className={`filter-tab-illustration ${
//                   activeTab === 'Typography'
//                     ? 'active' : 'inactive'
//                 }`}
//               >
//                 Typography
//               </button>
//                 <button className="carousel-next-button">
//                     <ChevronRight className="chevron-icon" />
//                 </button>
//             </div>
//           </div>

//           {/* Right Action Controls */}
//          <div className="right-action-controls">
//             {/* Theme Toggle Button */}
//             <div className="theme-toggle">
//                 <button
//                 onClick={() => setDarkMode(false)}
//                 className={`theme-toggle-button ${!darkMode ? 'active' : 'inactive'}`}
//                 >
//                 <Sun className="theme-icon" />
//                 </button>

//                 <button
//                 onClick={() => setDarkMode(true)}
//                 className={`theme-toggle-button ${darkMode ? 'active' : 'inactive'}`}
//                 >
//                 <Moon className="theme-icon" />
//                 </button>
//             </div>

//             {/* Upgrade Pro Button */}
//             <button className="upgrade-pro-button">
//                 <Sparkles className="upgrade-pro-icon" />
//                 Upgrade Pro
//             </button>
//             </div>
//         </header>

//         {/* DASHBOARD GRID CONTENT */}
//         <div className="dashboard-grid">
//           {/* LEFT & CENTER MAIN SECTION (8 COLS) */}
//           <div className="dashboard-left-main-column">
//             {/* Greeting & Header Pill Card */}
//             <div className="dashboard-greeting-card-header">
//               <div>
//                 <h1 className="dashboard-card-title">
//                   Hello, Mithun Ray <span className="bounce-inline">👋</span>
//                 </h1>
//                 <p className="dashboard-card-subtitle">What d you want to learn today?</p>
//               </div>

//              {/* Action Buttons */}
//                 <div className="action-buttons">
//                 <button className="rollover-button">
//                     Rollover
//                 </button>

//                 <button className="add-goal-button">
//                     <Plus className="add-goal-icon" />
//                     Add Your Goal
//                 </button>
//                 </div>
//             </div>

//             {/* AUDIO & QUICK RECOMMENDATIONS ROW */}
//             <div className="dashboard-inner-grid">
//                 {/* Audio Waveform Player (7 Cols) */}
//                 <div className="dashboard-summary-card">
//                     <div className="dashboard-summary-icon">
//                     <img
//                         src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80"
//                         alt="Audio Cover"
//                         className="summary-image"
//                     />
//                     </div>
//                     <div className="audio-track-content">
//                         <div className="audio-track-header">
//                             <div>
//                             <h4 className="audio-track-title">UI Design Creativity</h4>
//                             <p className="audio-track-author">Craig Young</p>
//                             </div>

//                             <span className="audio-track-duration">02:35</span>
//                         </div>

//                         {/* Fake Audio Waveform */}
//                         <div className="audio-waveform">
//                             {[40, 60, 30, 80, 100, 50, 70, 90, 45, 85, 60, 30, 75, 95, 50, 40, 65, 80, 30, 55, 70, 40].map(
//                             (height, idx) => (
//                                 <div
//                                 key={idx}
//                                 style={{ height: `${height}%` }}
//                                 className={`audio-waveform-bar ${
//                                     idx < 10 ? 'played' : 'unplayed'
//                                 }`}
//                                 />
//                             )
//                             )}
//                         </div>
//                     </div>
//                         <button
//                             onClick={() => setIsPlaying(!isPlaying)}
//                             className="play-button"
//                             >
//                             {isPlaying ? (
//                                 <Pause className="play-icon" />
//                             ) : (
//                                 <Play className="play-icon play-icon-offset" />
//                             )}
//                         </button>
//               </div>

//               {/* Previous Button Card (2 Cols) */}
//              <div className="previous-card">
//                 <div className="previous-icon-wrapper">
//                     <RotateCcw className="previous-icon" />
//                 </div>
//                 <span className="previous-label">Previous</span>
//             </div>

//               <div className="recommend-card">
//                 <div className="recommend-icons">
//                     <span className="recommend-icon icon-art">🎨</span>
//                     <span className="recommend-icon icon-edit">✏️</span>
//                     <span className="recommend-icon icon-launch">🚀</span>
//                 </div>

//                 <span className="recommend-label">Recommend</span>
//                 </div>
//             </div>

//             {/* MAIN FEATURED VIDEO PLAYER & WATCH LIST GRID */}
//             <div className="main-feature-video-card-grid">
//               {/* Main Course Video Card (8 Cols) */}
//               <div className="main-feature-video-main-card">
//                 <div className="main-feature-lesson-header">
//                     <h3 className="main-feature-lesson-title">Essentials for New Designers</h3>
//                     <p className="main-feature-lesson-subtitle">Understanding Keyframes</p>
//                 </div>

//                 {/* Video Player Box */}
//                 <div className="video-player-box-container group">
//                   <img
//                     src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
//                     alt="Video Thumbnail"
//                      className="video-thumbnail"
//                   />
//                   {/* Video Top Overlay */}
//                   <div className="video-top-overlay">
//                     <span className="video-status-dot" />
//                     <span className="video-author">By Blaine Conner</span>
//                 </div>

//                   {/* Video Controls / Play Overlay */}
//                   <div className="video-controls-overlay">
//                     <button className="video-play-button">
//                         <Play className="video-play-icon" />
//                     </button>
//                 </div>
//                   {/* Video Bottom Subtitles & Timeline **********************/}
//                     <div className="video-bottom-overlay">
//                     <p className="video-subtitle">
//                         In this video you will learn...
//                     </p>

//                     {/* Progress Bar */}
//                     <div className="video-progress-track">
//                         <div className="video-progress-fill" />
//                     </div>
//                     </div>
//                 </div>

//                 {/* Course Details Bottom Action Strip */}
//                 <div className="course-action-strip">
//                     <div className="watching-info">
//                         <div className="watching-avatars">
//                         <img
//                             src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
//                             alt="Viewer 1"
//                             className="watcher-avatar"
//                         />
//                         <img
//                             src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
//                             alt="Viewer 2"
//                             className="watcher-avatar"
//                         />
//                         <img
//                             src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
//                             alt="Viewer 3"
//                             className="watcher-avatar"
//                         />
//                         </div>

//                         <span className="watching-count">138 People Watching</span>
//                     </div>

//                     <div className="course-action-buttons">
//                         <button className="course-action-button">
//                         <MessageSquare className="comment-icon" />
//                         Leave Comment
//                         </button>

//                         <button className="course-action-button">
//                         View Description
//                         </button>
//                     </div>
//                     </div>
//               </div>

//               {/* Progress Watch Cards Column (4 Cols) */}
//               <div className="progress-watch-column">
//   {/* Progress Item 1 */}
//   <div className="progress-watch-card">
//     <div className="progress-watch-info">
//       <div className="progress-watch-icon progress-icon-primary">
//         <Sliders className="progress-icon" />
//       </div>
//       <div>
//         <span className="progress-watch-count">2/8 watched</span>
//         <h4 className="progress-watch-title">UI/UX Design</h4>
//       </div>
//     </div>
//     <MoreVertical className="progress-more-icon" />
//   </div>

//   {/* Progress Item 2 */}
//   <div className="progress-watch-card">
//     <div className="progress-watch-info">
//       <div className="progress-watch-icon progress-icon-secondary">
//         <Bookmark className="progress-icon" />
//       </div>
//       <div>
//         <span className="progress-watch-count">4/20 watched</span>
//         <h4 className="progress-watch-title">Branding</h4>
//       </div>
//     </div>
//     <MoreVertical className="progress-more-icon" />
//   </div>

//   {/* Progress Item 3 */}
//   <div className="progress-watch-card">
//     <div className="progress-watch-info">
//       <div className="progress-watch-icon progress-icon-secondary">
//         <Grid className="progress-icon" />
//       </div>
//       <div>
//         <span className="progress-watch-count">6/14 watched</span>
//         <h4 className="progress-watch-title">Front End</h4>
//       </div>
//     </div>
//     <MoreVertical className="progress-more-icon" />
//   </div>
//     {/* Progress Item 4 */}
//   <div className="progress-watch-card">
//     <div className="progress-watch-info">
//       <div className="progress-watch-icon progress-icon-secondary">
//         <HelpCircle className="progress-icon" />
//       </div>
//       <div>
//         <span className="progress-watch-count">10/14 watched</span>
//         <h4 className="progress-watch-title">Back End</h4>
//       </div>
//     </div>
//     <MoreVertical className="progress-more-icon" />
//   </div>
// </div>
//             </div>

//             {/* BOTTOM TWO COURSE CARDS ROW */}
// <div className="bottom-course-grid">
//   {/* Bottom Card 1 */}
//   <div className="bottom-course-card">
//     <div className="bottom-course-content">
//       <h4 className="bottom-course-title">
//         Introduction UX/UI design
//       </h4>
//       <p className="bottom-course-author">By Nathan Riley</p>

//       <div className="bottom-course-rating">
//         {[1, 2, 3, 4, 5].map((star) => (
//           <span key={star} className="bottom-course-star">★</span>
//         ))}
//       </div>

//       <span className="bottom-course-level">Beginning</span>

//       <div className="bottom-course-actions">
//         <span className="bottom-course-progress">
//           100% Completed
//         </span>
//         <button className="bottom-course-more-button">
//           <MoreHorizontal className="bottom-course-more-icon" />
//         </button>
//       </div>
//     </div>

//     <div className="bottom-course-image-wrapper">
//       <img
//         src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=300&auto=format&fit=crop&q=80"
//         alt="Course Preview"
//         className="bottom-course-image"
//       />
//     </div>
//   </div>

//   {/* Bottom Card 2 */}
//   <div className="bottom-course-card">
//     <div className="bottom-course-content">
//       <h4 className="bottom-course-title">
//         Typography and Font Pairs
//       </h4>
//       <p className="bottom-course-author">By Karyn Foley</p>

//       <div className="bottom-course-rating">
//         {[1, 2, 3, 4, 5].map((star) => (
//           <span key={star} className="bottom-course-star">★</span>
//         ))}
//       </div>

//       <span className="bottom-course-level">Intermediate</span>

//       <div className="bottom-course-actions">
//         <span className="bottom-course-progress">
//           50% In Progress
//         </span>
//         <button className="bottom-course-more-button">
//           <MoreHorizontal className="bottom-course-more-icon" />
//         </button>
//       </div>
//     </div>

//     <div className="bottom-course-image-wrapper">
//       <img
//         src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80"
//         alt="Course Preview"
//         className="bottom-course-image"
//       />
//     </div>
//   </div>
// </div>
//           </div>

//           {/* RIGHT COLUMN (CALENDAR & TASKS BOARD) (4 COLS) */}
//           <div className="right-sidebar-column">
//             {/* CALENDAR & SCHEDULE CARD */}
//             <div className="calendar-card">
//   {/* Calendar Header */}
//   <div className="calendar-header">
//     <h3 className="calendar-title">October 2024</h3>

//     <div className="calendar-navigation">
//       <button className="calendar-nav-button">
//         <ChevronLeft className="calendar-nav-icon" />
//       </button>
//       <button className="calendar-nav-button">
//         <ChevronRight className="calendar-nav-icon" />
//       </button>
//     </div>
//   </div>

//   {/* Day Selector Ribbon */}
//   <div className="calendar-day-grid">
//     {['Mon', 'Tue', 'Wed', 'Thr', 'Fri', 'Sat', 'Sun'].map((day) => (
//       <span key={day} className="calendar-day-label">
//         {day}
//       </span>
//     ))}

//     {[
//       { day: 12, code: 'Mon' },
//       { day: 13, code: 'Tue' },
//       { day: 15, code: 'Wed' },
//       { day: 16, code: 'Thr' },
//       { day: 17, code: 'Fri' },
//       { day: 18, code: 'Sat' },
//       { day: 19, code: 'Sun' },
//     ].map((item) => (
//       <button
//         key={item.day}
//         onClick={() => setSelectedDate(item.day)}
//         className={`calendar-date ${
//           selectedDate === item.day ? 'calendar-date-active' : ''
//         }`}
//       >
//         {item.day}
//       </button>
//     ))}
//   </div>

//   {/* Meeting Card */}
//   <div className="meeting-card">
//     <div className="meeting-info">
//       <div className="meeting-icon-wrapper">
//         <CalendarIcon className="meeting-icon" />
//       </div>

//       <div>
//         <h4 className="meeting-title">Team Meeting</h4>

//         <div className="meeting-details">
//           <span>12:00 - 01:30</span>
//           <span className="meeting-status-dot" />
//           <span>Motion Design</span>
//         </div>
//       </div>
//     </div>

//     <MoreVertical className="meeting-more-icon" />
//   </div>
//    <div className="meeting-card">
//     <div className="meeting-info">
//       <div className="meeting-icon-wrapper">
//         <CalendarIcon className="meeting-icon" />
//       </div>

//       <div>
//         <h4 className="meeting-title">UI Meeting</h4>

//         <div className="meeting-details">
//           <span>04:00 - 05:30</span>
//           <span className="meeting-status-dot" />
//           <span>UI Design</span>
//         </div>
//       </div>
//     </div>

//     <MoreVertical className="meeting-more-icon" />
//   </div>
// </div>

//             <div className="tasks-board-card">
//       {/* Board Header */}
//       <div className="tasks-board-header">
//         <h3 className="tasks-board-title">Tasks Board</h3>

//         <div className="tasks-board-actions">
//           <select className="tasks-status-select" defaultValue="In Progress">
//             <option>In Progress</option>
//             <option>Completed</option>
//           </select>

//           <button
//             type="button"
//             className="tasks-more-button"
//             aria-label="More task board options"
//           >
//             <MoreHorizontal className="tasks-more-icon" />
//           </button>
//         </div>
//       </div>

//       {/* Task Card 1 */}
//       <div className="task-card">
//         <div className="task-card-header">
//           <h4 className="task-card-title">Creativity in Logo design</h4>

//           <span className="task-category">Design</span>
//         </div>

//         <p className="task-description">
//           Navigating the journey through education is one of the most rewarding
//           and transformative experiences in life. An education path isn't just
//           about classes and grades.
//         </p>

//         <div className="task-card-footer">
//           <div className="task-time-log">
//             <Clock className="task-clock-icon" />
//             <span>Log: 13h 20m</span>
//           </div>

//           <span className="task-date-range">
//             23 Sep - 23 Oct, 2024
//           </span>
//         </div>
//       </div>

//       {/* Task Card 2 */}
//       <div className="task-card">
//         <div className="task-card-header">
//           <h4 className="task-card-title">UX Research</h4>

//           <span className="task-category">Re-design</span>
//         </div>

//         <p className="task-description">
//           Whether you're exploring new interests, preparing for a specific
//           career, or simply broadening your horizons, each step you take on
//           this path helps you build a brighter.
//         </p>

//         <div className="task-card-footer">
//           <div className="task-time-log">
//             <Clock className="task-clock-icon" />
//             <span>Log: 12h 18m</span>
//           </div>

//           <span className="task-date-range">
//             28 Sep - 20 Oct, 2024
//           </span>
//         </div>
//       </div>
//     </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

import { useState } from 'react';
import {
  Search,
  Bell,
  Settings,
  Grid,
  Bookmark,
  Video,
  Heart,
  Calendar as CalendarIcon,
  HelpCircle,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Sun,
  Moon,
  MoreVertical,
  MoreHorizontal,
  Clock,
  MessageSquare,
  GraduationCap,
  Sliders,
  Plus,
} from 'lucide-react';

import './Dashboard.css';
import './Dashboard2.css';
import './DashboardProgress.css';
import './DashboardBottomCard.css';
import './DashboardRight.css';
import FormPlaybookUI from './FormPlaybook';

const employees = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Senior UI/UX Designer',
    department: 'HR',
    performance: 98,
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    role: 'Senior UI/UX Designer',
    department: 'HR',
    performance: 98,
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
  },
];

const departments = [
  { id: 1, name: 'Engineering', count: 42, icon: Sliders },
  { id: 2, name: 'Human Resources', count: 12, icon: Bookmark },
  { id: 3, name: 'Sales & Marketing', count: 28, icon: Grid },
  { id: 4, name: 'Finance & Operations', count: 16, icon: HelpCircle },
];

const tasks = [
  {
    id: 1,
    title: 'Quarterly Performance Reviews',
    category: 'HR',
    description:
      'Review employee goals, evaluate performance, and collect feedback from team leads for the quarterly assessment cycle.',
    log: '13h 20m',
    dateRange: '01 Oct - 31 Oct, 2026',
    status: 'In Progress',
  },
  {
    id: 2,
    title: 'Employee Onboarding',
    category: 'Recruitment',
    description:
      'Coordinate new-hire documentation, assign onboarding sessions, prepare employee accounts, and help new team members settle in.',
    log: '12h 18m',
    dateRange: '05 Oct - 30 Oct, 2026',
    status: 'In Progress',
  },
  {
    id: 3,
    title: 'Attendance Report',
    category: 'Operations',
    description:
      'Review attendance records, verify leave requests, and prepare the monthly attendance summary for payroll processing.',
    log: '8h 45m',
    dateRange: '01 Oct - 20 Oct, 2026',
    status: 'Completed',
  },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('All Employees');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [taskStatus, setTaskStatus] = useState('In Progress');

  const today = new Date();

  const monthName = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const firstDayOffset =
    (new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      1
    ).getDay() +
      6) %
    7;

  const isToday = (day: number) =>
    day === today.getDate() &&
    currentMonth.getMonth() === today.getMonth() &&
    currentMonth.getFullYear() === today.getFullYear();

  const isSelected = (day: number) =>
    day === selectedDate.getDate() &&
    currentMonth.getMonth() === selectedDate.getMonth() &&
    currentMonth.getFullYear() === selectedDate.getFullYear();

  const selectedIsToday =
    selectedDate.toDateString() === today.toDateString();

  const changeMonth = (offset: number) => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + offset,
        1
      )
    );
  };

  const selectDay = (day: number) => {
    setSelectedDate(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      )
    );
  };

  const formattedSelectedDate = selectedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment =
      activeTab === 'All Employees' ||
      employee.department === activeTab;

    return matchesSearch && matchesDepartment;
  });

  const filteredTasks = tasks.filter(
    (task) => task.status === taskStatus
  );

  return (
    <div
      className="dashboard-container"
      data-theme={darkMode ? 'dark' : 'light'}
    >
      {/* ================= LEFT SIDEBAR ================= */}
      <aside className="sidebar">
        <div className="sidebar-menu">
          <div className="sidebar-menu-item">
            <div className="sidebar-button">
              <GraduationCap className="icon-size" />
            </div>
            <span className="mobile-title">EMS</span>
          </div>

          <div className="sidebar-toggle">
            <button
              type="button"
              aria-label="Dashboard"
              onClick={() => setActiveNav('home')}
              className={`home-nav-button ${
                activeNav === 'home' ? 'active' : 'inactive'
              }`}
            >
              <Grid className="grid-icon" />
            </button>

            <button
              type="button"
              aria-label="Employees"
              onClick={() => setActiveNav('bookmark')}
              className={`home-nav-button ${
                activeNav === 'bookmark' ? 'active' : 'inactive'
              }`}
            >
              <Bookmark className="bookmark-icon" />
            </button>

            <button
              type="button"
              aria-label="Departments"
              onClick={() => setActiveNav('courses')}
              className={`home-nav-button ${
                activeNav === 'courses' ? 'active' : 'inactive'
              }`}
            >
              <Video className="video-icon" />
            </button>

            <button
              type="button"
              aria-label="Favorites"
              onClick={() => setActiveNav('favorites')}
              className={`home-nav-button ${
                activeNav === 'favorites' ? 'active' : 'inactive'
              }`}
            >
              <Heart className="heart-icon" />
            </button>

            <button
              type="button"
              aria-label="Calendar"
              onClick={() => setActiveNav('calendar')}
              className={`home-nav-button ${
                activeNav === 'calendar' ? 'active' : 'inactive'
              }`}
            >
              <CalendarIcon className="calendar-icon" />
            </button>
          </div>

          <div className="sidebar-divider" />

          <div className="sidebar-actions">
            <button
              type="button"
              className="first-sidebar-icon-button"
              aria-label="Messages"
            >
              <MessageSquare className="message-icon" />
            </button>

            <button
              type="button"
              className="middle-sidebar-icon-button"
              aria-label="Notifications"
            >
              <Bell className="bell-icon" />
              <span className="notification-dot" />
            </button>

            <button
              type="button"
              className="lower-sidebar-icon-button"
              aria-label="Settings"
            >
              <Settings className="settings-icon" />
            </button>
          </div>
        </div>

        <div className="user-profile-sidebar-footer-actions">
          <button
            type="button"
            className="user-profile-mobile-menu-button"
            aria-label="Log out"
          >
            <LogOut className="logout-icon" />
          </button>

          <div className="profile-avatar">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
              alt="Admin profile"
              className="profile-avatar-image"
            />
            <span className="profile-online-indicator" />
          </div>
        </div>
      </aside>

      {/* ================= MAIN CONTENT AREA ================= */}
      <main className="main-content-area">
        <header className="top-bar-header-content">
          <div className="search-filter-container">
            <div className="sub-search-container">
              <input
                type="text"
                placeholder="Search employees, departments..."
                className="search-filter-input"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              <Search className="search-filter-icon" />
            </div>

            <div className="filter-chips-tabs">
              <button
                type="button"
                onClick={() => setActiveTab('All Employees')}
                className={`filter-chips-tab ${
                  activeTab === 'All Employees' ? 'active' : 'inactive'
                }`}
              >
                <Sliders className="sliders-chips-icon" />
                All Employees
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('Engineering')}
                className={`filter-tab-illustration ${
                  activeTab === 'Engineering' ? 'active' : 'inactive'
                }`}
              >
                Engineering
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('HR')}
                className={`filter-tab-illustration ${
                  activeTab === 'HR' ? 'active' : 'inactive'
                }`}
              >
                HR
              </button>

              <button
                type="button"
                className="carousel-next-button"
                aria-label="More filters"
              >
                <ChevronRight className="chevron-icon" />
              </button>
            </div>
          </div>

          <div className="right-action-controls">
            <div className="theme-toggle">
              <button
                type="button"
                aria-label="Light mode"
                onClick={() => setDarkMode(false)}
                className={`theme-toggle-button ${
                  !darkMode ? 'active' : 'inactive'
                }`}
              >
                <Sun className="theme-icon" />
              </button>

              <button
                type="button"
                aria-label="Dark mode"
                onClick={() => setDarkMode(true)}
                className={`theme-toggle-button ${
                  darkMode ? 'active' : 'inactive'
                }`}
              >
                <Moon className="theme-icon" />
              </button>
            </div>

            <button type="button" className="upgrade-pro-button">
              <Sparkles className="upgrade-pro-icon" />
              Manage Workforce
            </button>
          </div>
        </header>

        {/* ================= DASHBOARD GRID ================= */}
        <div> 
           <FormPlaybookUI />
        </div>
        <div className="dashboard-grid">
          
          <div className="dashboard-left-main-column">
            {/* Greeting */}
           
            <div className="dashboard-greeting-card-header">
              <div>
                <h1 className="dashboard-card-title">
                  Hello, Admin <span className="bounce-inline">👋</span>
                </h1>
                <p className="dashboard-card-subtitle">
                  Manage your team and track employee performance.
                </p>
              </div>

              <div className="action-buttons">
                <button type="button" className="rollover-button">
                  Export Report
                </button>

                <button type="button" className="add-goal-button">
                  <Plus className="add-goal-icon" />
                  Add Employee
                </button>
              </div>
            </div>

            {/* EMPLOYEE HIGHLIGHTS */}
            <div className="dashboard-inner-grid">
              <div className="dashboard-summary-card">
                <div className="dashboard-summary-icon">
                  <img
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&auto=format&fit=crop&q=80"
                    alt="Employee team"
                    className="summary-image"
                  />
                </div>

                <div className="audio-track-content">
                  <div className="audio-track-header">
                    <div>
                      <h4 className="audio-track-title">
                        Employee of the Month
                      </h4>
                      <p className="audio-track-author">
                        Priya Sharma · HR Department
                      </p>
                    </div>

                    <span className="audio-track-duration">98%</span>
                  </div>

                  <div className="audio-waveform">
                    {[
                      40, 60, 30, 80, 100, 50, 70, 90, 45, 85, 60,
                      30, 75, 95, 50, 40, 65, 80, 30, 55, 70, 40,
                    ].map((height, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className={`audio-waveform-bar ${
                          idx < 10 ? 'played' : 'unplayed'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="play-button"
                  aria-label={isPlaying ? 'Pause highlight' : 'Play highlight'}
                >
                  {isPlaying ? (
                    <Pause className="play-icon" />
                  ) : (
                    <Play className="play-icon play-icon-offset" />
                  )}
                </button>
              </div>

              <div className="previous-card">
                <div className="previous-icon-wrapper">
                  <RotateCcw className="previous-icon" />
                </div>
                <span className="previous-label">Recent Activity</span>
              </div>

              <div className="recommend-card">
                <div className="recommend-icons">
                  <span className="recommend-icon icon-art">👥</span>
                  <span className="recommend-icon icon-edit">🏢</span>
                  <span className="recommend-icon icon-launch">📊</span>
                </div>
                <span className="recommend-label">Departments</span>
              </div>
            </div>

            {/* EMPLOYEE PERFORMANCE */}
            <div className="main-feature-video-card-grid">
              <div className="main-feature-video-main-card">
                <div className="main-feature-lesson-header">
                  <h3 className="main-feature-lesson-title">
                    Employee Performance Overview
                  </h3>
                  <p className="main-feature-lesson-subtitle">
                    Team collaboration and workplace highlights
                  </p>
                </div>

                <div className="video-player-box-container group">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
                    alt="Employees collaborating in an office"
                    className="video-thumbnail"
                  />

                  <div className="video-top-overlay">
                    <span className="video-status-dot" />
                    <span className="video-author">
                      Human Resources Team
                    </span>
                  </div>

                  <div className="video-controls-overlay">
                    <button
                      type="button"
                      className="video-play-button"
                      aria-label="View employee overview"
                    >
                      <Play className="video-play-icon" />
                    </button>
                  </div>

                  <div className="video-bottom-overlay">
                    <p className="video-subtitle">
                      Building a productive and engaged workforce
                    </p>
                    <div className="video-progress-track">
                      <div className="video-progress-fill" />
                    </div>
                  </div>
                </div>

                <div className="course-action-strip">
                  <div className="watching-info">
                    <div className="watching-avatars">
                      <img
                        src={employees[0].image}
                        alt={employees[0].name}
                        className="watcher-avatar"
                      />
                      <img
                        src={employees[1].image}
                        alt={employees[1].name}
                        className="watcher-avatar"
                      />
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
                        alt="Employee Ananya"
                        className="watcher-avatar"
                      />
                    </div>

                    <span className="watching-count">
                      248 Active Employees
                    </span>
                  </div>

                  <div className="course-action-buttons">
                    <button type="button" className="course-action-button">
                      <MessageSquare className="comment-icon" />
                      Send Announcement
                    </button>

                    <button type="button" className="course-action-button">
                      View Employee Report
                    </button>
                  </div>
                </div>
              </div>

              {/* DEPARTMENTS */}
              <div className="progress-watch-column">
                {departments.map((department, index) => {
                  const DepartmentIcon = department.icon;

                  return (
                    <div className="progress-watch-card" key={department.id}>
                      <div className="progress-watch-info">
                        <div
                          className={`progress-watch-icon ${
                            index === 0
                              ? 'progress-icon-primary'
                              : 'progress-icon-secondary'
                          }`}
                        >
                          <DepartmentIcon className="progress-icon" />
                        </div>

                        <div>
                          <span className="progress-watch-count">
                            {department.count} employees
                          </span>
                          <h4 className="progress-watch-title">
                            {department.name}
                          </h4>
                        </div>
                      </div>

                      <MoreVertical className="progress-more-icon" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* EMPLOYEE PROFILES */}
            <div className="bottom-course-grid">
              {filteredEmployees.map((employee) => (
                <div className="bottom-course-card" key={employee.id}>
                  <div className="bottom-course-content">
                    <h4 className="bottom-course-title">
                      {employee.name}
                    </h4>

                    <p className="bottom-course-author">
                      {employee.role}
                    </p>

                    <div className="bottom-course-rating">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="bottom-course-star">
                          ★
                        </span>
                      ))}
                    </div>

                    <span className="bottom-course-level">
                      Full-time
                    </span>

                    <div className="bottom-course-actions">
                      <span className="bottom-course-progress">
                        Performance: {employee.performance}%
                      </span>

                      <button
                        type="button"
                        className="bottom-course-more-button"
                        aria-label={`More options for ${employee.name}`}
                      >
                        <MoreHorizontal className="bottom-course-more-icon" />
                      </button>
                    </div>
                  </div>

                  <div className="bottom-course-image-wrapper">
                    <img
                      src={employee.image}
                      alt={employee.name}
                      className="bottom-course-image"
                    />
                  </div>
                </div>
              ))}

              {filteredEmployees.length === 0 && (
                <p className="bottom-course-author">
                  No employees found.
                </p>
              )}
            </div>
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="right-sidebar-column">
            {/* CALENDAR & TEAM SCHEDULE */}
            <div className="calendar-card">
              <div className="calendar-header">
                <h3 className="calendar-title">{monthName}</h3>

                <div className="calendar-navigation">
                  <button
                    type="button"
                    className="calendar-nav-button"
                    aria-label="Previous month"
                    onClick={() => changeMonth(-1)}
                  >
                    <ChevronLeft className="calendar-nav-icon" />
                  </button>

                  <button
                    type="button"
                    className="calendar-nav-button"
                    aria-label="Next month"
                    onClick={() => changeMonth(1)}
                  >
                    <ChevronRight className="calendar-nav-icon" />
                  </button>
                </div>
              </div>

              <div className="calendar-day-grid">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
                  (day) => (
                    <span key={day} className="calendar-day-label">
                      {day}
                    </span>
                  )
                )}

                {Array.from({ length: firstDayOffset }).map((_, index) => (
                  <div
                    key={`empty-${index}`}
                    className="calendar-empty-cell"
                    aria-hidden="true"
                  />
                ))}

                {Array.from(
                  { length: daysInMonth },
                  (_, index) => index + 1
                ).map((day) => (
                  <button
                    type="button"
                    key={day}
                    onClick={() => selectDay(day)}
                    aria-label={`${currentMonth.toLocaleDateString('en-US', {
                      month: 'long',
                    })} ${day}`}
                    aria-pressed={isSelected(day)}
                    className={`calendar-date ${
                      isSelected(day) ? 'calendar-date-active' : ''
                    }`}
                  >
                    {day}
                    {isToday(day) && (
                      <span className="calendar-today-label">Today</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="meeting-card">
                <div className="meeting-info">
                  <div className="meeting-icon-wrapper">
                    <CalendarIcon className="meeting-icon" />
                  </div>

                  <div>
                    <h4 className="meeting-title">
                      {selectedIsToday
                        ? "Today's Team Schedule"
                        : 'Team Schedule'}
                    </h4>

                    <div className="meeting-details">
                      <span>{formattedSelectedDate}</span>
                      <span className="meeting-status-dot" />
                      <span>
                        {selectedIsToday ? 'Today' : 'Selected date'}
                      </span>
                    </div>
                  </div>
                </div>

                <MoreVertical className="meeting-more-icon" />
              </div>

              <div className="meeting-card">
                <div className="meeting-info">
                  <div className="meeting-icon-wrapper">
                    <CalendarIcon className="meeting-icon" />
                  </div>

                  <div>
                    <h4 className="meeting-title">Daily Stand-up</h4>

                    <div className="meeting-details">
                      <span>09:30 - 10:00</span>
                      <span className="meeting-status-dot" />
                      <span>Engineering</span>
                    </div>
                  </div>
                </div>

                <MoreVertical className="meeting-more-icon" />
              </div>

              <div className="meeting-card">
                <div className="meeting-info">
                  <div className="meeting-icon-wrapper">
                    <CalendarIcon className="meeting-icon" />
                  </div>

                  <div>
                    <h4 className="meeting-title">HR Review</h4>

                    <div className="meeting-details">
                      <span>14:00 - 15:00</span>
                      <span className="meeting-status-dot" />
                      <span>Human Resources</span>
                    </div>
                  </div>
                </div>

                <MoreVertical className="meeting-more-icon" />
              </div>
            </div>

            {/* TASKS BOARD */}
            <div className="tasks-board-card">
              <div className="tasks-board-header">
                <h3 className="tasks-board-title">Tasks Board</h3>

                <div className="tasks-board-actions">
                  <select
                    className="tasks-status-select"
                    value={taskStatus}
                    onChange={(event) => setTaskStatus(event.target.value)}
                    aria-label="Filter tasks by status"
                  >
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>

                  <button
                    type="button"
                    className="tasks-more-button"
                    aria-label="More task board options"
                  >
                    <MoreHorizontal className="tasks-more-icon" />
                  </button>
                </div>
              </div>

              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <div className="task-card" key={task.id}>
                    <div className="task-card-header">
                      <h4 className="task-card-title">{task.title}</h4>
                      <span className="task-category">{task.category}</span>
                    </div>

                    <p className="task-description">{task.description}</p>

                    <div className="task-card-footer">
                      <div className="task-time-log">
                        <Clock className="task-clock-icon" />
                        <span>Log: {task.log}</span>
                      </div>

                      <span className="task-date-range">
                        {task.dateRange}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="task-description">
                  No tasks found for this status.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}