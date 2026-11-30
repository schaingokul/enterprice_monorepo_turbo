// import { useState } from 'react';
// import {
//   Search,
//   Bell,
//   Settings,
//   Grid,
//   Bookmark,
//   Video,
//   Heart,
//   Calendar as CalendarIcon,
 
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
//   MessageSquare,
//   GraduationCap,
//   Sliders,
//   Plus
// } from 'lucide-react';

// export default function Dashboard() {
//   const [activeTab, setActiveTab] = useState('UI/UX Design');
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [activeNav, setActiveNav] = useState('home');
//   const [darkMode, setDarkMode] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(15);

//   return (
//     <div className="min-h-screen bg-[#f3f2ed] text-[#1e1e24] font-sans p-3 md:p-5 flex flex-col xl:flex-row gap-5 max-w-[1700px] mx-auto select-none">
//       {/* ================= LEFT SIDEBAR ================= */}
//       <aside className="w-full xl:w-20 bg-[#fbfbfa] rounded-[32px] p-4 flex xl:flex-col items-center justify-between shadow-sm border border-[#e8e7e1] shrink-0">
//         <div className="flex xl:flex-col items-center gap-6 w-full">
//           {/* Logo */}
//           <div className="flex items-center gap-3 xl:flex-col justify-center">
//             <div className="w-12 h-12 bg-[#18191c] text-white rounded-2xl flex items-center justify-center shadow-md cursor-pointer hover:bg-black transition">
//               <GraduationCap className="w-7 h-7" />
//             </div>
//             <span className="xl:hidden font-bold text-lg tracking-tight">Quest</span>
//           </div>

//           {/* Upper Nav Pill Container */}
//           <div className="flex xl:flex-col items-center bg-[#eae8e1] p-1.5 rounded-full gap-2 mt-0 xl:mt-2">
//             <button
//               onClick={() => setActiveNav('home')}
//               className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
//                 activeNav === 'home' ? 'bg-[#18191c] text-white shadow' : 'text-[#6e6e73] hover:text-black'
//               }`}
//             >
//               <Grid className="w-5 h-5" />
//             </button>
//             <button
//               onClick={() => setActiveNav('bookmark')}
//               className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
//                 activeNav === 'bookmark' ? 'bg-[#18191c] text-white shadow' : 'text-[#6e6e73] hover:text-black'
//               }`}
//             >
//               <Bookmark className="w-5 h-5" />
//             </button>
//             <button
//               onClick={() => setActiveNav('courses')}
//               className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
//                 activeNav === 'courses' ? 'bg-[#18191c] text-white shadow' : 'text-[#6e6e73] hover:text-black'
//               }`}
//             >
//               <Video className="w-5 h-5" />
//             </button>
//             <button
//               onClick={() => setActiveNav('favorites')}
//               className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
//                 activeNav === 'favorites' ? 'bg-[#18191c] text-white shadow' : 'text-[#6e6e73] hover:text-black'
//               }`}
//             >
//               <Heart className="w-5 h-5" />
//             </button>
//             <button
//               onClick={() => setActiveNav('calendar')}
//               className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
//                 activeNav === 'calendar' ? 'bg-[#18191c] text-white shadow' : 'text-[#6e6e73] hover:text-black'
//               }`}
//             >
//               <CalendarIcon className="w-5 h-5" />
//             </button>
//           </div>

//           {/* Divider */}
//           <div className="hidden xl:block w-8 h-[1px] bg-[#dcdad0] my-1" />

//           {/* Lower Nav Group */}
//           <div className="hidden xl:flex flex-col items-center gap-4 text-[#78777a]">
//             <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#eae8e1] transition relative">
//               <MessageSquare className="w-5 h-5" />
//             </button>
//             <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#eae8e1] transition relative">
//               <Bell className="w-5 h-5" />
//               <span className="w-2.5 h-2.5 bg-[#fbbd08] rounded-full absolute top-2 right-2 border-2 border-[#fbfbfa]" />
//             </button>
//             <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#eae8e1] transition">
//               <Settings className="w-5 h-5" />
//             </button>
//           </div>
//         </div>

//         {/* User Profile */}
//         <div className="flex xl:flex-col items-center gap-3">
//           <button className="xl:hidden w-10 h-10 rounded-full bg-[#eae8e1] flex items-center justify-center">
//             <LogOut className="w-5 h-5 text-[#555]" />
//           </button>
//           <div className="relative cursor-pointer group">
//             <img
//               src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
//               alt="Mithun Ray Profile"
//               className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-md group-hover:scale-105 transition"
//             />
//             <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></span>
//           </div>
//         </div>
//       </aside>

//       {/* ================= MAIN CONTENT AREA ================= */}
//       <main className="flex-1 flex flex-col gap-5 overflow-x-hidden">
//         {/* TOP BAR NAVIGATION */}
//         <header className="flex flex-col md:flex-row items-center justify-between gap-4">
//           {/* Search & Filter Chips Bar */}
//           <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto flex-1">
//             <div className="relative flex-1 max-w-xs md:max-w-sm">
//               <input
//                 type="text"
//                 placeholder="Search anything..."
//                 className="w-full bg-[#eae8e1] text-[#222] placeholder-[#888782] px-4 py-3 pl-10 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#18191c]/20 transition"
//               />
//               <Search className="w-4 h-4 text-[#777671] absolute left-3.5 top-1/2 -translate-y-1/2" />
//             </div>

//             {/* Chips */}
//             <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
//               <button
//                 onClick={() => setActiveTab('UI/UX Design')}
//                 className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition flex items-center gap-2 shrink-0 ${
//                   activeTab === 'UI/UX Design'
//                     ? 'bg-[#18191c] text-[#fbbd08] shadow'
//                     : 'bg-[#eae8e1] text-[#55544f] hover:bg-[#e0ded6]'
//                 }`}
//               >
//                 <Sliders className="w-3.5 h-3.5" />
//                 UI/UX Design
//               </button>
//               <button
//                 onClick={() => setActiveTab('Illustration')}
//                 className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition shrink-0 ${
//                   activeTab === 'Illustration'
//                     ? 'bg-[#18191c] text-[#fbbd08] shadow'
//                     : 'bg-white text-[#55544f] hover:bg-[#eae8e1] border border-[#e5e4de]'
//                 }`}
//               >
//                 Illustration
//               </button>
//               <button
//                 onClick={() => setActiveTab('Typography')}
//                 className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition shrink-0 ${
//                   activeTab === 'Typography'
//                     ? 'bg-[#18191c] text-[#fbbd08] shadow'
//                     : 'bg-white text-[#55544f] hover:bg-[#eae8e1] border border-[#e5e4de]'
//                 }`}
//               >
//                 Typography
//               </button>
//               <button className="w-9 h-9 rounded-full bg-white border border-[#e5e4de] flex items-center justify-center hover:bg-[#eae8e1] transition text-[#555] shrink-0">
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>

//           {/* Right Action Controls */}
//           <div className="flex items-center gap-3 w-full md:w-auto justify-end">
//             {/* Theme Toggle Button */}
//             <div className="bg-[#eae8e1] p-1 rounded-full flex items-center gap-1">
//               <button
//                 onClick={() => setDarkMode(false)}
//                 className={`p-2 rounded-full transition ${!darkMode ? 'bg-[#18191c] text-[#fbbd08] shadow' : 'text-[#777]'}`}
//               >
//                 <Sun className="w-4 h-4" />
//               </button>
//               <button
//                 onClick={() => setDarkMode(true)}
//                 className={`p-2 rounded-full transition ${darkMode ? 'bg-[#18191c] text-[#fbbd08] shadow' : 'text-[#777]'}`}
//               >
//                 <Moon className="w-4 h-4" />
//               </button>
//             </div>

//             {/* Upgrade Pro Button */}
//             <button className="bg-[#18191c] hover:bg-black text-[#fbbd08] font-bold text-xs px-5 py-3 rounded-full shadow-lg transition flex items-center gap-2">
//               <Sparkles className="w-4 h-4 fill-current" />
//               Upgrade Pro
//             </button>
//           </div>
//         </header>

//         {/* DASHBOARD GRID CONTENT */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
//           {/* LEFT & CENTER MAIN SECTION (8 COLS) */}
//           <div className="lg:col-span-8 flex flex-col gap-5">
//             {/* Greeting & Header Pill Card */}
//             <div className="bg-white rounded-[32px] p-6 shadow-sm border border-[#e8e7e1] flex flex-col md:flex-row md:items-center justify-between gap-4">
//               <div>
//                 <h1 className="text-2xl font-bold tracking-tight text-[#18191c] flex items-center gap-2">
//                   Hello, Mithun Ray <span className="inline-block animate-bounce">👋</span>
//                 </h1>
//                 <p className="text-[#888782] text-sm mt-0.5 font-medium">What d you want to learn today?</p>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex items-center gap-3">
//                 <button className="bg-[#eae8e1] hover:bg-[#e0ded6] text-[#555] text-xs font-semibold px-4 py-2.5 rounded-full transition">
//                   Rollover
//                 </button>
//                 <button className="bg-[#eae8e1] hover:bg-[#e0ded6] text-[#18191c] text-xs font-semibold px-4 py-2.5 rounded-full transition flex items-center gap-1.5">
//                   <Plus className="w-4 h-4" />
//                   Add Your Goal
//                 </button>
//               </div>
//             </div>

//             {/* AUDIO & QUICK RECOMMENDATIONS ROW */}
//             <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
//               {/* Audio Waveform Player (7 Cols) */}
//               <div className="md:col-span-7 bg-white rounded-[28px] p-4 border border-[#e8e7e1] shadow-sm flex items-center gap-4">
//                 <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow">
//                   <img
//                     src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80"
//                     alt="Audio Cover"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <h4 className="text-sm font-bold text-[#18191c] truncate">UI Design Creativity</h4>
//                       <p className="text-xs text-[#888782] font-medium">Craig Young</p>
//                     </div>
//                     <span className="text-xs font-semibold text-[#888782] bg-[#f4f3ee] px-2 py-0.5 rounded-md">02:35</span>
//                   </div>
//                   {/* Fake Audio Waveform */}
//                   <div className="flex items-center gap-1 mt-3 h-6">
//                     {[40, 60, 30, 80, 100, 50, 70, 90, 45, 85, 60, 30, 75, 95, 50, 40, 65, 80, 30, 55, 70, 40].map(
//                       (height, idx) => (
//                         <div
//                           key={idx}
//                           style={{ height: `${height}%` }}
//                           className={`w-1 rounded-full transition-all ${
//                             idx < 10 ? 'bg-[#18191c]' : 'bg-[#e5e3db]'
//                           }`}
//                         />
//                       )
//                     )}
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setIsPlaying(!isPlaying)}
//                   className="w-10 h-10 rounded-full bg-[#18191c] text-[#fbbd08] flex items-center justify-center shrink-0 hover:scale-105 transition shadow"
//                 >
//                   {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
//                 </button>
//               </div>

//               {/* Previous Button Card (2 Cols) */}
//               <div className="md:col-span-2 bg-[#eae8e1] rounded-[28px] p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#e2e0d7] transition shadow-sm">
//                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-xs mb-1">
//                   <RotateCcw className="w-4 h-4 text-[#18191c]" />
//                 </div>
//                 <span className="text-xs font-bold text-[#18191c]">Previous</span>
//               </div>

//               {/* Recommend Card (3 Cols) */}
//               <div className="md:col-span-3 bg-white rounded-[28px] p-4 border border-[#e8e7e1] flex flex-col items-center justify-center text-center shadow-sm">
//                 <div className="flex -space-x-2 mb-2">
//                   <span className="w-7 h-7 rounded-full bg-[#ff7675] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">🎨</span>
//                   <span className="w-7 h-7 rounded-full bg-[#74b9ff] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">✏️</span>
//                   <span className="w-7 h-7 rounded-full bg-[#a29bfe] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">🚀</span>
//                 </div>
//                 <span className="text-xs font-bold text-[#18191c]">Recommend</span>
//               </div>
//             </div>

//             {/* MAIN FEATURED VIDEO PLAYER & WATCH LIST GRID */}
//             <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
//               {/* Main Course Video Card (8 Cols) */}
//               <div className="md:col-span-8 bg-white rounded-[32px] p-5 border border-[#e8e7e1] shadow-sm flex flex-col justify-between">
//                 <div className="mb-4">
//                   <h3 className="text-lg font-bold text-[#18191c]">Essentials for New Designers</h3>
//                   <p className="text-xs text-[#888782] font-medium">Understanding Keyframes</p>
//                 </div>

//                 {/* Video Player Box */}
//                 <div className="relative rounded-2xl overflow-hidden group shadow-md bg-black">
//                   <img
//                     src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
//                     alt="Course Video Thumbnail"
//                     className="w-full h-56 md:h-64 object-cover opacity-90 group-hover:scale-105 transition duration-500"
//                   />
//                   {/* Video Top Overlay */}
//                   <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2">
//                     <span className="w-2 h-2 rounded-full bg-[#fbbd08]" />
//                     <span className="text-[11px] font-semibold text-white">By Blaine Conner</span>
//                   </div>

//                   {/* Video Controls / Play Overlay */}
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <button className="w-14 h-14 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white flex items-center justify-center transition hover:scale-110 border border-white/20 shadow-xl">
//                       <Play className="w-6 h-6 fill-current ml-1" />
//                     </button>
//                   </div>

//                   {/* Video Bottom Subtitles & Timeline */}
//                   <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
//                     <p className="text-xs text-white/90 mb-2 font-medium italic">
//                       In this video you will learn...
//                     </p>
//                     {/* Progress Bar */}
//                     <div className="w-full bg-white/30 rounded-full h-1.5 overflow-hidden">
//                       <div className="bg-[#fbbd08] h-full w-[45%] rounded-full" />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Course Details Bottom Action Strip */}
//                 <div className="flex items-center justify-between mt-4 pt-2">
//                   <div className="flex items-center gap-3">
//                     <div className="flex -space-x-2">
//                       <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
//                       <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
//                       <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
//                     </div>
//                     <span className="text-xs font-bold text-[#18191c]">138 People Watching</span>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <button className="bg-[#eae8e1] hover:bg-[#e0ded6] text-[#18191c] text-xs font-semibold px-3.5 py-2 rounded-full flex items-center gap-1.5 transition">
//                       <MessageSquare className="w-3.5 h-3.5" />
//                       Leave Comment
//                     </button>
//                     <button className="bg-[#eae8e1] hover:bg-[#e0ded6] text-[#18191c] text-xs font-semibold px-3.5 py-2 rounded-full transition">
//                       View Description
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Progress Watch Cards Column (4 Cols) */}
//               <div className="md:col-span-4 flex flex-col gap-3 justify-between">
//                 {/* Progress Item 1 */}
//                 <div className="bg-white rounded-[24px] p-4 border border-[#e8e7e1] shadow-sm flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <div className="w-12 h-12 bg-[#18191c] rounded-2xl flex items-center justify-center text-[#fbbd08] shadow">
//                       <Sliders className="w-5 h-5" />
//                     </div>
//                     <div>
//                       <span className="text-[11px] font-bold text-[#888782] block">2/8 watched</span>
//                       <h4 className="text-sm font-bold text-[#18191c]">UI/UX Design</h4>
//                     </div>
//                   </div>
//                   <MoreVertical className="w-4 h-4 text-[#888782] cursor-pointer hover:text-black" />
//                 </div>

//                 {/* Progress Item 2 */}
//                 <div className="bg-white rounded-[24px] p-4 border border-[#e8e7e1] shadow-sm flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <div className="w-12 h-12 bg-[#f6f5f0] border border-[#e5e3db] rounded-2xl flex items-center justify-center text-[#18191c]">
//                       <Bookmark className="w-5 h-5" />
//                     </div>
//                     <div>
//                       <span className="text-[11px] font-bold text-[#888782] block">4/20 watched</span>
//                       <h4 className="text-sm font-bold text-[#18191c]">Branding</h4>
//                     </div>
//                   </div>
//                   <MoreVertical className="w-4 h-4 text-[#888782] cursor-pointer hover:text-black" />
//                 </div>

//                 {/* Progress Item 3 */}
//                 <div className="bg-white rounded-[24px] p-4 border border-[#e8e7e1] shadow-sm flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <div className="w-12 h-12 bg-[#f6f5f0] border border-[#e5e3db] rounded-2xl flex items-center justify-center text-[#18191c]">
//                       <Grid className="w-5 h-5" />
//                     </div>
//                     <div>
//                       <span className="text-[11px] font-bold text-[#888782] block">6/14 watched</span>
//                       <h4 className="text-sm font-bold text-[#18191c]">Front End</h4>
//                     </div>
//                   </div>
//                   <MoreVertical className="w-4 h-4 text-[#888782] cursor-pointer hover:text-black" />
//                 </div>
//               </div>
//             </div>

//             {/* BOTTOM TWO COURSE CARDS ROW */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* Bottom Card 1 */}
//               <div className="bg-white rounded-[32px] p-5 border border-[#e8e7e1] shadow-sm flex justify-between items-center gap-4">
//                 <div className="flex-1">
//                   <h4 className="font-bold text-[#18191c] text-sm">Introduction UX/UI design</h4>
//                   <p className="text-xs text-[#888782] font-medium mb-3">By Nathan Riley</p>

//                   <div className="flex items-center gap-1 mb-4">
//                     {[1, 2, 3, 4, 5].map((star) => (
//                       <span key={star} className="text-[#fbbd08] text-xs">★</span>
//                     ))}
//                   </div>

//                   <span className="text-xs font-bold text-[#888782] block mb-1">Beginning</span>
//                   <div className="flex items-center gap-2">
//                     <span className="bg-[#18191c] text-white text-[11px] font-bold px-3 py-1 rounded-full">
//                       100% Completed
//                     </span>
//                     <button className="w-7 h-7 rounded-full bg-[#f4f3ee] flex items-center justify-center text-[#888782] hover:text-black">
//                       <MoreHorizontal className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </div>

//                 <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0 shadow">
//                   <img
//                     src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=300&auto=format&fit=crop&q=80"
//                     alt="Course Preview"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>

//               {/* Bottom Card 2 */}
//               <div className="bg-white rounded-[32px] p-5 border border-[#e8e7e1] shadow-sm flex justify-between items-center gap-4">
//                 <div className="flex-1">
//                   <h4 className="font-bold text-[#18191c] text-sm">Typography and Font Pairs</h4>
//                   <p className="text-xs text-[#888782] font-medium mb-3">By Karyn Foley</p>

//                   <div className="flex items-center gap-1 mb-4">
//                     {[1, 2, 3, 4, 5].map((star) => (
//                       <span key={star} className="text-[#fbbd08] text-xs">★</span>
//                     ))}
//                   </div>

//                   <span className="text-xs font-bold text-[#888782] block mb-1">Intermediate</span>
//                   <div className="flex items-center gap-2">
//                     <span className="bg-[#18191c] text-white text-[11px] font-bold px-3 py-1 rounded-full">
//                       50% In Progress
//                     </span>
//                     <button className="w-7 h-7 rounded-full bg-[#f4f3ee] flex items-center justify-center text-[#888782] hover:text-black">
//                       <MoreHorizontal className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </div>

//                 <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0 shadow">
//                   <img
//                     src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80"
//                     alt="Course Preview"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT COLUMN (CALENDAR & TASKS BOARD) (4 COLS) */}
//           <div className="lg:col-span-4 flex flex-col gap-5">
//             {/* CALENDAR & SCHEDULE CARD */}
//             <div className="bg-white rounded-[32px] p-6 border border-[#e8e7e1] shadow-sm flex flex-col justify-between">
//               {/* Calendar Header */}
//               <div className="flex items-center justify-between mb-5">
//                 <h3 className="font-bold text-lg text-[#18191c]">September 2024</h3>
//                 <div className="flex items-center gap-1">
//                   <button className="w-8 h-8 rounded-full bg-[#f4f3ee] hover:bg-[#eae8e1] flex items-center justify-center text-[#555] transition">
//                     <ChevronLeft className="w-4 h-4" />
//                   </button>
//                   <button className="w-8 h-8 rounded-full bg-[#f4f3ee] hover:bg-[#eae8e1] flex items-center justify-center text-[#555] transition">
//                     <ChevronRight className="w-4 h-4" />
//                   </button>
//                 </div>
//               </div>

//               {/* Day Selector Ribbon */}
//               <div className="grid grid-cols-7 text-center gap-1 mb-6">
//                 {['Mon', 'Tue', 'Wed', 'Thr', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
//                   <span key={day} className="text-[11px] font-bold text-[#a09f99] uppercase mb-1">
//                     {day}
//                   </span>
//                 ))}
//                 {[
//                   { day: 12, code: 'Mon' },
//                   { day: 13, code: 'Tue' },
//                   { day: 15, code: 'Wed', active: true },
//                   { day: 16, code: 'Thr' },
//                   { day: 17, code: 'Fri' },
//                   { day: 18, code: 'Sat' },
//                   { day: 19, code: 'Sun' }
//                 ].map((item) => (
//                   <button
//                     key={item.day}
//                     onClick={() => setSelectedDate(item.day)}
//                     className={`py-2 text-xs font-bold rounded-full transition flex flex-col items-center justify-center ${
//                       selectedDate === item.day
//                         ? 'bg-[#fbbd08] text-[#18191c] shadow-md font-extrabold scale-105'
//                         : 'text-[#18191c] hover:bg-[#f4f3ee]'
//                     }`}
//                   >
//                     {item.day}
//                   </button>
//                 ))}
//               </div>

//               {/* Meeting Card */}
//               <div className="bg-[#fbfbfa] border border-[#e8e7e1] rounded-2xl p-4 flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-xl bg-[#eae8e1] flex items-center justify-center text-[#18191c]">
//                     <CalendarIcon className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <h4 className="text-sm font-bold text-[#18191c]">Team Meeting</h4>
//                     <div className="flex items-center gap-2 text-xs text-[#888782] font-medium">
//                       <span>12:00 - 01:30</span>
//                       <span className="w-1.5 h-1.5 rounded-full bg-[#fbbd08]" />
//                       <span>Motion Design</span>
//                     </div>
//                   </div>
//                 </div>
//                 <MoreVertical className="w-4 h-4 text-[#888782] cursor-pointer hover:text-black" />
//               </div>
//             </div>

//             {/* TASKS BOARD CARD */}
//             <div className="bg-white rounded-[32px] p-6 border border-[#e8e7e1] shadow-sm flex-1 flex flex-col gap-4">
//               {/* Board Header */}
//               <div className="flex items-center justify-between">
//                 <h3 className="font-bold text-lg text-[#18191c]">Tasks Board</h3>
//                 <div className="flex items-center gap-2">
//                   <select className="bg-[#f4f3ee] text-xs font-bold text-[#18191c] px-3 py-1.5 rounded-full outline-none border-none cursor-pointer">
//                     <option>In Progress</option>
//                     <option>Completed</option>
//                   </select>
//                   <button className="w-8 h-8 rounded-full bg-[#f4f3ee] flex items-center justify-center text-[#555] hover:text-black">
//                     <MoreHorizontal className="w-4 h-4" />
//                   </button>
//                 </div>
//               </div>

//               {/* Task Card 1 */}
//               <div className="bg-[#fbfbfa] border border-[#e8e7e1] rounded-[24px] p-5 flex flex-col gap-3">
//                 <div className="flex items-center justify-between">
//                   <h4 className="font-bold text-[#18191c] text-sm">Creativity in Logo design</h4>
//                   <span className="bg-[#fbbd08] text-[#18191c] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
//                     Design
//                   </span>
//                 </div>

//                 <p className="text-xs text-[#888782] leading-relaxed font-medium">
//                   Navigating the journey through education is one of the most rewarding and transformative experiences in life. An education path isn't just about classes and grades.
//                 </p>

//                 <div className="flex items-center justify-between pt-2 border-t border-[#eee]">
//                   <div className="flex items-center gap-1.5 text-xs text-[#888782] font-semibold bg-[#f4f3ee] px-3 py-1 rounded-full">
//                     <Clock className="w-3.5 h-3.5" />
//                     <span>Log: 13h 20m</span>
//                   </div>
//                   <span className="text-[11px] font-bold text-[#a09f99]">23 Sep - 23 Oct, 2024</span>
//                 </div>
//               </div>

//               {/* Task Card 2 */}
//               <div className="bg-[#fbfbfa] border border-[#e8e7e1] rounded-[24px] p-5 flex flex-col gap-3">
//                 <div className="flex items-center justify-between">
//                   <h4 className="font-bold text-[#18191c] text-sm">UX Research</h4>
//                   <span className="bg-[#fbbd08] text-[#18191c] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
//                     Re-design
//                   </span>
//                 </div>

//                 <p className="text-xs text-[#888782] leading-relaxed font-medium">
//                   Whether you're exploring new interests, preparing for a specific career, or simply broadening your horizons, each step you take on this path helps you build a brighter.
//                 </p>

//                 <div className="flex items-center justify-between pt-2 border-t border-[#eee]">
//                   <div className="flex items-center gap-1.5 text-xs text-[#888782] font-semibold bg-[#f4f3ee] px-3 py-1 rounded-full">
//                     <Clock className="w-3.5 h-3.5" />
//                     <span>Log: 12h 18m</span>
//                   </div>
//                   <span className="text-[11px] font-bold text-[#a09f99]">28 Sep - 20 Oct, 2024</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }