import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sliders,
  User,
  Palette,
  Bell,
  Lock,
  ShieldCheck,
  Gamepad2,
  Eye,
  Info,
  Swords,
  Search,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Volume2,
  VolumeX,
  Smartphone,
  HardDrive,
  RefreshCw,
  Trash2,
  Key,
  Globe2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, Avatar, Badge, ProgressBar, ThemeToggle, Modal, Input } from '../ui';
import { useTheme } from '../../context/ThemeContext';

export function SettingsMain() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('general'); // 'general' | 'account' | 'appearance' | 'notifications' | 'privacy' | 'security' | 'game' | 'accessibility' | 'about'
  const [searchQuery, setSearchQuery] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  // Settings State Form
  const [settings, setSettings] = useState({
    // General
    language: 'English',
    timezone: 'UTC+05:30 (IST)',
    dateFormat: 'DD/MM/YYYY',
    autoSave: true,
    defaultLanding: 'Dashboard',

    // Account
    username: 'Vignesh_Dev',
    email: 'vignesh@codearena.gg',
    tag: 'Vignesh#2048',

    // Appearance
    accentColor: '#00F0FF',
    fontSize: 'Medium',
    compactMode: false,
    animationSpeed: 'Normal',

    // Notifications
    emailNotifs: true,
    battleAlerts: true,
    dailyMissions: true,
    achievementAlerts: true,
    leaderboardUpdates: true,
    friendRequests: true,
    sfxNotifs: true,
    pushNotifs: true,

    // Privacy
    profileVisibility: 'Public',
    onlineStatus: 'Visible to All',
    battleHistoryVisibility: 'Public',
    leaderboardVisibility: 'Show Rank',

    // Game Preferences
    difficultyPref: 'Hard',
    favLang: 'JavaScript',
    battleTimerPref: '45s',
    sfxVolume: 80,
    musicVolume: 65,
    animationQuality: 'Ultra',
    particleEffects: true,
    damageNumbers: true,
    autoSkip: false,

    // Accessibility
    highContrast: false,
    largeText: false,
    reduceMotion: false,
    keyboardNav: true,
    screenReader: false,
    colorBlindMode: 'None',
  });

  const menuItems = [
    { id: 'general', label: 'General', icon: Sliders },
    { id: 'account', label: 'Account', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'game', label: 'Game Preferences', icon: Gamepad2 },
    { id: 'accessibility', label: 'Accessibility', icon: ShieldCheck },
    { id: 'about', label: 'About', icon: Info },
  ];

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="min-h-screen bg-bg-base text-txt-primary flex flex-col cyber-grid antialiased select-none">
      
      {/* ---------------------------------------------------- */}
      {/* TOP NAVIGATION BAR                                   */}
      {/* ---------------------------------------------------- */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <Link to="/dashboard" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all">
            <Swords className="w-5 h-5 text-brand-cyan" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-wider text-txt-primary">CODE</span>
              <span className="font-extrabold text-base tracking-wider gradient-text-cyan">ARENA</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase font-mono text-txt-muted -mt-1">System Preferences</p>
          </div>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <Input
            placeholder="Search settings (e.g. 'Theme', 'Notifications', 'Audio')..."
            icon={Search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-1.5 text-xs bg-surface-hover/40"
          />
        </div>

        {/* Right Utilities */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-white/10">
            <Avatar size="sm" rank="radiant" status="online" name="Vignesh" />
            <span className="text-xs font-bold text-txt-primary hidden sm:inline">Vignesh_Dev</span>
          </Link>
        </div>

      </header>

      {/* ---------------------------------------------------- */}
      {/* MAIN CONTAINER (LEFT MENU + MAIN PANEL + RIGHT SIDEBAR)*/}
      {/* ---------------------------------------------------- */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 relative z-10">
        
        {/* -------------------------------------------------- */}
        {/* LEFT SETTINGS NAVIGATION MENU                      */}
        {/* -------------------------------------------------- */}
        <aside className="w-full lg:w-64 glass-panel p-4 rounded-3xl border border-slate-800/80 shrink-0 space-y-2 h-fit">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-txt-muted px-3 block mb-2">
            SETTINGS CATEGORIES
          </span>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer select-none text-left
                    ${
                      isActive
                        ? 'bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 text-brand-cyan border border-brand-cyan/40 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                        : 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover/60'
                    }
                  `}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-cyan' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* -------------------------------------------------- */}
        {/* MAIN SETTINGS PANEL                                */}
        {/* -------------------------------------------------- */}
        <main className="flex-1 space-y-6">
          
          {/* Header Bar */}
          <div className="glass-panel p-6 rounded-3xl border border-brand-cyan/30 flex items-center justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold capitalize text-txt-primary">
                {activeSection} <span className="gradient-text-cyan">Settings</span>
              </h1>
              <p className="text-xs text-txt-secondary mt-0.5">
                Customize your gaming environment, notifications, and security preferences.
              </p>
            </div>

            <Button variant="cyan" size="sm" onClick={handleSave}>
              Save Changes
            </Button>
          </div>

          {/* Toast Notification Notice */}
          <AnimatePresence>
            {savedToast && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-bold flex items-center gap-3 shadow-lg"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Preferences saved successfully! All updates applied.</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* -------------------------------------------------- */}
          {/* SECTION 1: GENERAL                                 */}
          {/* -------------------------------------------------- */}
          {activeSection === 'general' && (
            <Card title="General Preferences" subtitle="System region & layout settings" icon={Sliders} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Language</label>
                  <select
                    value={settings.language}
                    onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60 focus:outline-none focus:border-brand-cyan"
                  >
                    <option value="English">English (US)</option>
                    <option value="Japanese">Japanese (日本語)</option>
                    <option value="German">German (Deutsch)</option>
                    <option value="Spanish">Spanish (Español)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Time Zone</label>
                  <select
                    value={settings.timezone}
                    onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60 focus:outline-none focus:border-brand-cyan"
                  >
                    <option value="UTC+05:30 (IST)">UTC+05:30 (Asia/Kolkata IST)</option>
                    <option value="UTC-05:00 (EST)">UTC-05:00 (America/New_York EST)</option>
                    <option value="UTC+00:00 (GMT)">UTC+00:00 (London GMT)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Date Format</label>
                  <select
                    value={settings.dateFormat}
                    onChange={(e) => setSettings({ ...settings, dateFormat: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60 focus:outline-none focus:border-brand-cyan"
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Default Landing Page</label>
                  <select
                    value={settings.defaultLanding}
                    onChange={(e) => setSettings({ ...settings, defaultLanding: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60 focus:outline-none focus:border-brand-cyan"
                  >
                    <option value="Dashboard">Dashboard</option>
                    <option value="Battle Arena">Battle Arena</option>
                    <option value="Leaderboard">Leaderboard</option>
                  </select>
                </div>

              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-txt-primary">Auto Save Settings</h4>
                  <p className="text-xs text-txt-muted">Automatically save preference changes as you edit.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoSave}
                  onChange={(e) => setSettings({ ...settings, autoSave: e.target.checked })}
                  className="w-5 h-5 rounded border-slate-700 bg-surface-hover text-brand-cyan focus:ring-brand-cyan/40 cursor-pointer"
                />
              </div>
            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 2: ACCOUNT                                 */}
          {/* -------------------------------------------------- */}
          {activeSection === 'account' && (
            <Card title="Account Settings" subtitle="Gamer credentials & authentication info" icon={User} className="space-y-6">
              <div className="flex items-center gap-4 pb-4 border-b border-white/10">
                <Avatar size="lg" rank="radiant" status="online" name="Vignesh" />
                <div>
                  <h3 className="text-base font-bold text-txt-primary">{settings.username}</h3>
                  <p className="text-xs text-txt-muted font-mono">{settings.tag}</p>
                </div>
              </div>

              <div className="space-y-4">
                <Input label="Username" value={settings.username} onChange={(e) => setSettings({ ...settings, username: e.target.value })} />
                <Input label="Email Address" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} />
                <Input label="Gamer Tag" value={settings.tag} onChange={(e) => setSettings({ ...settings, tag: e.target.value })} />
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                <Button variant="secondary" size="sm">Change Password</Button>
                <Button variant="danger" size="sm">Delete Account</Button>
              </div>
            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 3: APPEARANCE                              */}
          {/* -------------------------------------------------- */}
          {activeSection === 'appearance' && (
            <Card title="Appearance & Themes" subtitle="Customize neon colors & UI density" icon={Palette} className="space-y-6">
              
              <div className="space-y-3">
                <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Theme Mode</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={toggleTheme}
                    className={`p-3 rounded-2xl border text-center font-bold text-xs cursor-pointer ${theme === 'dark' ? 'border-brand-cyan bg-brand-cyan/20 text-brand-cyan' : 'border-slate-700 glass-panel'}`}
                  >
                    Dark Mode
                  </button>
                  <button
                    onClick={toggleTheme}
                    className={`p-3 rounded-2xl border text-center font-bold text-xs cursor-pointer ${theme === 'light' ? 'border-brand-cyan bg-brand-cyan/20 text-brand-cyan' : 'border-slate-700 glass-panel'}`}
                  >
                    Light Mode
                  </button>
                  <button
                    className="p-3 rounded-2xl border border-slate-700 glass-panel text-center font-bold text-xs opacity-50 cursor-not-allowed"
                  >
                    System Mode
                  </button>
                </div>
              </div>

              {/* Accent Color Picker */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Accent Color Picker</label>
                <div className="flex items-center gap-3">
                  {['#00F0FF', '#8B5CF6', '#10B981', '#F59E0B', '#F43F5E'].map((clr) => (
                    <button
                      key={clr}
                      onClick={() => setSettings({ ...settings, accentColor: clr })}
                      style={{ backgroundColor: clr }}
                      className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${settings.accentColor === clr ? 'scale-125 border-white shadow-lg' : 'border-transparent'}`}
                    />
                  ))}
                </div>
              </div>

            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 4: NOTIFICATIONS                           */}
          {/* -------------------------------------------------- */}
          {activeSection === 'notifications' && (
            <Card title="Notification Preferences" subtitle="Alerts & Sound toggles" icon={Bell} className="space-y-4">
              {[
                { key: 'emailNotifs', label: 'Email Notifications', desc: 'Receive battle summaries and weekly digests.' },
                { key: 'battleAlerts', label: 'Battle Alerts', desc: 'Alert when an AI opponent challenges you.' },
                { key: 'dailyMissions', label: 'Daily Challenges', desc: 'Reminders when 24h missions refresh.' },
                { key: 'achievementAlerts', label: 'Achievement Alerts', desc: 'Pushes when unlocking new trophies.' },
                { key: 'sfxNotifs', label: 'Sound SFX Alerts', desc: 'Play procedural UI audio on events.' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-hover/40 border border-white/5">
                  <div>
                    <h4 className="text-xs font-bold text-txt-primary">{item.label}</h4>
                    <p className="text-[11px] text-txt-muted">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                    className="w-5 h-5 rounded border-slate-700 bg-surface-hover text-brand-cyan focus:ring-brand-cyan/40 cursor-pointer"
                  />
                </div>
              ))}
            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 5: PRIVACY                                 */}
          {/* -------------------------------------------------- */}
          {activeSection === 'privacy' && (
            <Card title="Privacy Settings" subtitle="Control profile & leaderboard visibility" icon={Eye} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Profile Visibility</label>
                  <select
                    value={settings.profileVisibility}
                    onChange={(e) => setSettings({ ...settings, profileVisibility: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60"
                  >
                    <option value="Public">Public (Everyone)</option>
                    <option value="Friends Only">Friends Only</option>
                    <option value="Private">Private</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Online Status</label>
                  <select
                    value={settings.onlineStatus}
                    onChange={(e) => setSettings({ ...settings, onlineStatus: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60"
                  >
                    <option value="Visible to All">Visible to All</option>
                    <option value="Friends Only">Friends Only</option>
                    <option value="Invisible">Invisible</option>
                  </select>
                </div>
              </div>
            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 6: SECURITY                                */}
          {/* -------------------------------------------------- */}
          {activeSection === 'security' && (
            <Card title="Security & Authentication" subtitle="Two-Factor & Session Management" icon={Lock} className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h4 className="text-xs font-bold text-txt-primary">Two-Factor Authentication (2FA)</h4>
                    <p className="text-[11px] text-txt-muted">Authenticator App is currently ENABLED.</p>
                  </div>
                </div>
                <Badge variant="emerald" size="sm">ACTIVE</Badge>
              </div>

              <div className="p-4 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-2 text-xs">
                <h4 className="font-bold text-txt-primary">Active Sessions</h4>
                <div className="flex items-center justify-between text-txt-muted font-mono">
                  <span>Windows 11 PC (Chrome 122)</span>
                  <span className="text-emerald-400 font-bold">Current Session</span>
                </div>
              </div>
            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 7: GAME PREFERENCES                        */}
          {/* -------------------------------------------------- */}
          {activeSection === 'game' && (
            <Card title="Game & Arena Preferences" subtitle="Audio volumes & Battle options" icon={Gamepad2} className="space-y-6">
              
              {/* Audio Volume Range Sliders */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-txt-secondary font-bold">Sound Effects Volume</span>
                    <span className="text-brand-cyan font-bold">{settings.sfxVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={settings.sfxVolume}
                    onChange={(e) => setSettings({ ...settings, sfxVolume: parseInt(e.target.value, 10) })}
                    className="w-full accent-brand-cyan cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-txt-secondary font-bold">Music Volume</span>
                    <span className="text-brand-purple font-bold">{settings.musicVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={settings.musicVolume}
                    onChange={(e) => setSettings({ ...settings, musicVolume: parseInt(e.target.value, 10) })}
                    className="w-full accent-brand-purple cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Preferred Language</label>
                  <select
                    value={settings.favLang}
                    onChange={(e) => setSettings({ ...settings, favLang: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60"
                  >
                    <option value="JavaScript">JavaScript</option>
                    <option value="C++">C++ Systems</option>
                    <option value="Python">Python</option>
                    <option value="Rust">Rust</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider block">Battle Timer</label>
                  <select
                    value={settings.battleTimerPref}
                    onChange={(e) => setSettings({ ...settings, battleTimerPref: e.target.value })}
                    className="w-full bg-surface-hover/50 text-txt-primary text-xs font-bold rounded-xl py-2.5 px-3 border border-slate-700/60"
                  >
                    <option value="30s">30 Seconds (Blitz)</option>
                    <option value="45s">45 Seconds (Standard)</option>
                    <option value="60s">60 Seconds (Extended)</option>
                  </select>
                </div>
              </div>

            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 8: ACCESSIBILITY                          */}
          {/* -------------------------------------------------- */}
          {activeSection === 'accessibility' && (
            <Card title="Accessibility Settings" subtitle="Visual & Keyboard options" icon={ShieldCheck} className="space-y-4">
              {[
                { key: 'highContrast', label: 'High Contrast Mode', desc: 'Increase contrast ratio across text & panel borders.' },
                { key: 'reduceMotion', label: 'Reduce Motion', desc: 'Minimize animations and particle transitions.' },
                { key: 'keyboardNav', label: 'Keyboard Navigation', desc: 'Enable 1-4 keybindings in battle arena.' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-hover/40 border border-white/5">
                  <div>
                    <h4 className="text-xs font-bold text-txt-primary">{item.label}</h4>
                    <p className="text-[11px] text-txt-muted">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                    className="w-5 h-5 rounded border-slate-700 bg-surface-hover text-brand-cyan focus:ring-brand-cyan/40 cursor-pointer"
                  />
                </div>
              ))}
            </Card>
          )}

          {/* -------------------------------------------------- */}
          {/* SECTION 9: ABOUT                                   */}
          {/* -------------------------------------------------- */}
          {activeSection === 'about' && (
            <Card title="About Code Arena" subtitle="System version & release notes" icon={Info} className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-txt-primary">Application Version</span>
                <Badge variant="cyan" size="sm">v1.4.2-radiant</Badge>
              </div>

              <div className="space-y-2 text-xs text-txt-secondary leading-relaxed">
                <p>Code Arena is a premier AI Coding Battle platform built with React, Vite, and Tailwind CSS.</p>
                <p>© 2026 Code Arena. All rights reserved.</p>
              </div>
            </Card>
          )}

        </main>

        {/* ---------------------------------------------------- */}
        {/* RIGHT SIDEBAR PANEL                                  */}
        {/* ---------------------------------------------------- */}
        <aside className="w-full lg:w-80 space-y-6 shrink-0">
          
          {/* Live Theme Preview Card */}
          <div className="glass-panel p-5 rounded-3xl border border-brand-cyan/30 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-txt-primary font-mono">Live Preview</h4>
            </div>

            <div className="p-4 rounded-2xl bg-bg-surface/80 border border-brand-cyan/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-txt-primary">Accent Theme</span>
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: settings.accentColor }} />
              </div>
              <p className="text-[11px] text-txt-muted font-mono">Mode: {theme.toUpperCase()}</p>
            </div>
          </div>

          {/* Local Storage Usage */}
          <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <HardDrive className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-txt-primary font-mono">Storage Usage</h4>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-txt-muted">Local Cache</span>
                <span className="text-brand-cyan font-bold">4.2 MB / 50 MB</span>
              </div>
              <ProgressBar progress={8.4} />
            </div>
          </div>

        </aside>

      </div>

    </div>
  );
}
