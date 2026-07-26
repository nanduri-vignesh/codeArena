import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Swords,
  LayoutDashboard,
  Trophy,
  Award,
  User,
  Settings,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  Sparkles,
  Bot,
  Calendar,
  Lightbulb,
  ChevronDown,
  Coins,
  Shield,
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ThemeToggle, Avatar, Badge, Input, Button } from '../ui';
import { mockUserData, mockDashboardNews, mockUpcomingEvents } from '../../data/mockData';

export function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const storedUser = localStorage.getItem('code_arena_user');
  const user = storedUser ? JSON.parse(storedUser) : mockUserData;

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'arena', label: 'Battle Arena', icon: Swords, path: '/arena' },
    { id: 'challenges', label: 'Daily Challenges', icon: Calendar, path: '/daily-challenges' },
    { id: 'achievements', label: 'Achievements', icon: Award, path: '/achievements' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/notifications' },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-bg-base text-txt-primary flex flex-col cyber-grid">
      
      {/* ---------------------------------------------------- */}
      {/* TOP NAVBAR                                           */}
      {/* ---------------------------------------------------- */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Left Side: Mobile Menu Button & Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-2 rounded-xl glass-panel text-txt-primary hover:text-brand-cyan transition-colors"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-cyan/40 shadow-[0_0_12px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.6)] transition-all">
              <Swords className="w-4 h-4 text-brand-cyan" />
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-base tracking-wider text-txt-primary">CODE</span>
              <span className="font-extrabold text-base tracking-wider gradient-text-cyan">ARENA</span>
            </div>
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <Input
            placeholder="Search battles, AI bots, challenges..."
            icon={Search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-1.5 text-xs bg-surface-hover/40"
          />
        </div>

        {/* Right Side: Quick Stats, Notifications, Theme Toggle, User Profile Dropdown */}
        <div className="flex items-center gap-2.5">
          
          {/* Player Quick Coins Pill */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold">
            <Coins className="w-3.5 h-3.5" />
            <span>12,450 Gold</span>
          </div>

          {/* Notifications Icon with Dropdown */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-xl glass-panel glass-panel-hover text-txt-primary hover:text-brand-cyan transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-cyan animate-ping" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-cyan" />
            </button>

            <AnimatePresence>
              {notificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-80 glass-panel rounded-2xl border border-brand-cyan/30 p-4 shadow-[0_10px_40px_rgba(0,0,0,0.8)] z-50 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-xs font-bold text-txt-primary">Notifications (2)</span>
                    <Badge variant="cyan" size="sm">NEW</Badge>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2 rounded-xl bg-surface-hover/60 border border-white/5 space-y-1">
                      <p className="font-bold text-brand-cyan">Daily Streak Claimed!</p>
                      <p className="text-txt-secondary text-[11px]">You claimed 7-day streak bonus: +200 XP & 50 Gold.</p>
                    </div>
                    <div className="p-2 rounded-xl bg-surface-hover/60 border border-white/5 space-y-1">
                      <p className="font-bold text-purple-400">Match Challenge Received</p>
                      <p className="text-txt-secondary text-[11px]">Claude 3.7 AI challenges you to a 1v1 Quick Duel.</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/10 text-center">
                    <Link
                      to="/notifications"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-xs font-mono font-bold text-brand-cyan hover:underline"
                    >
                      View All Notifications →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Player Avatar Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-xl glass-panel hover:border-brand-cyan/40 transition-all cursor-pointer"
            >
              <Avatar size="sm" rank="radiant" status="online" name={user.name} />
              <div className="hidden sm:block text-left pr-1">
                <span className="text-xs font-bold text-txt-primary block leading-tight">{user.username}</span>
                <span className="text-[10px] text-brand-cyan font-mono leading-tight">Radiant #{user.globalRank || 14}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-txt-muted hidden sm:block" />
            </button>

            <AnimatePresence>
              {userDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 glass-panel rounded-2xl border border-brand-cyan/30 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.8)] z-50 space-y-1"
                >
                  <Link
                    to="/profile"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-txt-primary hover:bg-surface-hover hover:text-brand-cyan transition-colors"
                  >
                    <User className="w-4 h-4" />
                    <span>My Profile</span>
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-txt-primary hover:bg-surface-hover hover:text-brand-cyan transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </Link>
                  <div className="border-t border-white/10 my-1" />
                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      localStorage.removeItem('code_arena_user');
                      navigate('/login');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </header>

      {/* ---------------------------------------------------- */}
      {/* MAIN LAYOUT WRAPPER (SIDEBAR + CONTENT + RIGHT PANEL)*/}
      {/* ---------------------------------------------------- */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto relative">
        
        {/* -------------------------------------------------- */}
        {/* LEFT SIDEBAR (DESKTOP)                             */}
        {/* -------------------------------------------------- */}
        <aside className="hidden lg:flex flex-col w-64 glass-panel border-r border-slate-800/80 p-4 sticky top-16 h-[calc(100vh-4rem)] justify-between">
          <div className="space-y-6">
            
            {/* Player Mini Badge Card */}
            <div className="p-3 rounded-2xl bg-surface-hover/40 border border-brand-cyan/30 flex items-center gap-3">
              <Avatar size="md" rank="radiant" status="online" name={user.name} />
              <div>
                <span className="text-xs font-bold text-txt-primary block">{user.username}</span>
                <span className="text-[10px] text-brand-cyan font-mono">Level {user.level || 42} Architect</span>
              </div>
            </div>

            {/* Navigation Menu Links */}
            <nav className="space-y-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-txt-muted px-3 block mb-2">
                MAIN MENU
              </span>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`
                      flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer select-none
                      ${
                        isActive
                          ? 'bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 text-brand-cyan border border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                          : 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover/60'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-brand-cyan' : ''}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Logout Button */}
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => navigate('/login')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/10 hover:border hover:border-rose-500/30 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* -------------------------------------------------- */}
        {/* MOBILE SIDEBAR DRAWER                             */}
        {/* -------------------------------------------------- */}
        <AnimatePresence>
          {mobileSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileSidebarOpen(false)}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-40 lg:hidden"
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="fixed top-0 bottom-0 left-0 z-50 w-72 glass-panel border-r border-brand-cyan/30 p-6 flex flex-col justify-between lg:hidden"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Swords className="w-5 h-5 text-brand-cyan" />
                      <span className="font-extrabold text-lg text-txt-primary">CODE ARENA</span>
                    </div>
                    <button onClick={() => setMobileSidebarOpen(false)} className="text-txt-muted hover:text-txt-primary">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <nav className="space-y-2">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.id}
                          to={item.path}
                          onClick={() => setMobileSidebarOpen(false)}
                          className={`
                            flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all
                            ${
                              isActive
                                ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40'
                                : 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover'
                            }
                          `}
                        >
                          <Icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                <button
                  onClick={() => {
                    setMobileSidebarOpen(false);
                    navigate('/login');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-500/10 text-rose-400 font-bold text-sm border border-rose-500/30"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* -------------------------------------------------- */}
        {/* MAIN DASHBOARD CONTENT AREA                        */}
        {/* -------------------------------------------------- */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto">
          {children}
        </main>

        {/* -------------------------------------------------- */}
        {/* RIGHT ACTIVITY PANEL (DESKTOP XL)                  */}
        {/* -------------------------------------------------- */}
        <aside className="hidden xl:flex flex-col w-80 glass-panel border-l border-slate-800/80 p-5 space-y-6 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          
          {/* Top Player Spotlight Card */}
          <div className="glass-panel p-4 rounded-2xl border border-amber-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-2.5 py-0.5 rounded-bl-xl bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold uppercase">
              #1 SPOTLIGHT
            </div>
            <div className="flex items-center gap-3 mb-3">
              <Avatar size="md" rank="radiant" status="in_battle" name="AlphaCoder" />
              <div>
                <h4 className="text-xs font-bold text-txt-primary">AlphaCoder_99</h4>
                <p className="text-[10px] text-amber-400 font-mono">3,420 ELO • 98% Win Rate</p>
              </div>
            </div>
            <p className="text-[11px] text-txt-secondary leading-relaxed">
              Achieved 24 consecutive Radiant AI duel victories this week!
            </p>
          </div>

          {/* Latest News Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-txt-primary uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
                Latest News
              </span>
            </div>
            <div className="space-y-2.5">
              {mockDashboardNews.map((news) => (
                <div key={news.id} className="p-3 rounded-xl bg-surface-hover/40 border border-white/5 hover:border-brand-cyan/30 transition-all cursor-pointer">
                  <Badge variant="cyan" size="sm" className="mb-1">{news.tag}</Badge>
                  <h5 className="text-xs font-bold text-txt-primary hover:text-brand-cyan transition-colors">{news.title}</h5>
                  <p className="text-[10px] text-txt-muted mt-1 font-mono">{news.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-txt-primary uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                Upcoming Events
              </span>
            </div>
            <div className="space-y-2.5">
              {mockUpcomingEvents.map((evt) => (
                <div key={evt.id} className="p-3 rounded-xl bg-surface-hover/40 border border-white/5 hover:border-brand-purple/30 transition-all cursor-pointer">
                  <h5 className="text-xs font-bold text-txt-primary">{evt.title}</h5>
                  <p className="text-[11px] text-brand-purple font-mono font-bold mt-0.5">{evt.prize}</p>
                  <p className="text-[10px] text-txt-muted mt-1 font-mono">{evt.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Pro Tip */}
          <div className="p-4 rounded-2xl bg-gradient-to-tr from-brand-cyan/10 to-brand-purple/10 border border-brand-cyan/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-cyan">
              <Lightbulb className="w-4 h-4" />
              <span>Daily Arena Tip</span>
            </div>
            <p className="text-xs text-txt-secondary leading-relaxed">
              When solving binary search tree duels, check edge cases with null nodes early to save 15 seconds off your runtime score!
            </p>
          </div>

        </aside>

      </div>

    </div>
  );
}
