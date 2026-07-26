import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Swords,
  Shield,
  Zap,
  Flame,
  Trophy,
  Award,
  Star,
  Users,
  Code,
  Globe2,
  Calendar,
  Share2,
  Copy,
  Check,
  Edit3,
  Sparkles,
  Sliders,
  CheckCircle2,
  Lock,
  Search,
  Coins,
  MessageSquare,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, Avatar, Badge, ProgressBar, ThemeToggle, Modal, Input } from '../ui';
import { mockUserData, mockUserStats, mockRecentMatches, mockAchievements } from '../../data/mockData';
import { rankTiersData } from '../../data/mockLeaderboardData';

export function ProfileMain() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('code_arena_user');
    const base = stored ? JSON.parse(stored) : mockUserData;
    return {
      ...mockUserData,
      ...base,
      tag: `${base.name || 'Vignesh'}#2048`,
      country: '🇮🇳 India',
      joinDate: 'Joined January 2026',
      bio: 'Competitive coder & algorithm architect. Maining C++ & JavaScript. Battling AI bots daily to reach Radiant #1.',
      favLanguage: 'JavaScript / C++',
      friends: 142,
      followers: 1850,
      following: 84,
    };
  });

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'skills' | 'inventory' | 'history'
  const [inventoryTab, setInventoryTab] = useState('frames'); // 'avatars' | 'frames' | 'themes' | 'effects' | 'titles'
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Edit profile form state
  const [editForm, setEditForm] = useState({
    bio: user.bio,
    tag: user.tag,
    favLanguage: user.favLanguage,
  });

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://codearena.gg/u/${user.username}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      bio: editForm.bio,
      tag: editForm.tag,
      favLanguage: editForm.favLanguage,
    }));
    setIsEditModalOpen(false);
  };

  const skillsData = [
    { name: 'Algorithms', level: 95 },
    { name: 'Data Structures', level: 90 },
    { name: 'JavaScript / TypeScript', level: 96 },
    { name: 'C++ Systems', level: 92 },
    { name: 'Python AI', level: 88 },
    { name: 'Java Architecture', level: 85 },
    { name: 'Problem Solving', level: 94 },
    { name: 'Logical Thinking', level: 98 },
  ];

  const inventoryItems = {
    frames: [
      { id: 'f1', name: 'Radiant Cyber Ring', unlocked: true, border: 'border-brand-cyan shadow-[0_0_15px_#00F0FF]' },
      { id: 'f2', name: 'Grandmaster Pulse', unlocked: true, border: 'border-purple-500 shadow-[0_0_15px_#A855F7]' },
      { id: 'f3', name: 'Gold Champion', unlocked: true, border: 'border-amber-400 shadow-[0_0_15px_#FBBF24]' },
      { id: 'f4', name: 'Legendary Obsidian', unlocked: false, border: 'border-slate-700' },
    ],
    titles: [
      { id: 't1', name: 'Radiant Code Architect', unlocked: true },
      { id: 't2', name: 'AI Slayer', unlocked: true },
      { id: 't3', name: 'Algorithm Wizard', unlocked: true },
      { id: 't4', name: 'Grandmaster Challenger', unlocked: false },
    ],
    themes: [
      { id: 'th1', name: 'Cyberpunk Cyan & Purple', unlocked: true },
      { id: 'th2', name: 'Obsidian Dark HUD', unlocked: true },
      { id: 'th3', name: 'Valorant Red Matrix', unlocked: false },
    ],
    effects: [
      { id: 'e1', name: 'Neon Particle Pulse', unlocked: true },
      { id: 'e2', name: 'Lightning Victory Burst', unlocked: true },
      { id: 'e3', name: 'Holographic Scanline', unlocked: false },
    ],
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
            <p className="text-[10px] tracking-widest uppercase font-mono text-txt-muted -mt-1">Gamer Profile</p>
          </div>
        </Link>

        {/* Center Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-surface-hover/50 p-1.5 rounded-2xl border border-slate-800/60">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'overview' ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40 shadow-sm' : 'text-txt-secondary hover:text-txt-primary'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'skills' ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40 shadow-sm' : 'text-txt-secondary hover:text-txt-primary'
            }`}
          >
            Skills & Stack
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'inventory' ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40 shadow-sm' : 'text-txt-secondary hover:text-txt-primary'
            }`}
          >
            Inventory
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'history' ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40 shadow-sm' : 'text-txt-secondary hover:text-txt-primary'
            }`}
          >
            Match History
          </button>
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            <Avatar size="sm" rank="radiant" status="online" name="Vignesh" />
            <span className="text-xs font-bold text-txt-primary hidden sm:inline">Vignesh_Dev</span>
          </div>
        </div>

      </header>

      {/* ---------------------------------------------------- */}
      {/* MAIN CONTAINER                                       */}
      {/* ---------------------------------------------------- */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-8 relative z-10">
        
        {/* Main Content Column */}
        <main className="flex-1 space-y-8">
          
          {/* -------------------------------------------------- */}
          {/* PROFILE HERO COVER BANNER                          */}
          {/* -------------------------------------------------- */}
          <section className="relative rounded-3xl overflow-hidden glass-panel border border-brand-cyan/40 shadow-[0_0_50px_rgba(0,240,255,0.15)]">
            
            {/* Cover Image */}
            <div className="h-44 sm:h-56 w-full relative overflow-hidden border-b border-white/10">
              <img src="/profile-cover.png" alt="Profile Cover Art" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-transparent" />
            </div>

            {/* Profile Avatar & Bio Overlay */}
            <div className="p-6 sm:p-8 pt-0 relative z-10 -mt-16 sm:-mt-20 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6 text-center sm:text-left">
              
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5">
                <div className="relative">
                  <Avatar size="xl" rank="radiant" status="online" name={user.name} className="ring-4 ring-bg-surface shadow-[0_0_30px_rgba(0,240,255,0.5)]" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-txt-primary">{user.username}</h1>
                    <span className="text-xs font-mono text-txt-muted">{user.tag}</span>
                    <Badge variant="cyan" size="sm">Radiant Tier (#14 Global)</Badge>
                  </div>

                  <p className="text-xs text-brand-purple font-mono font-bold">{user.title}</p>
                  
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-txt-muted font-mono pt-1">
                    <span>{user.country}</span>
                    <span>•</span>
                    <span>{user.joinDate}</span>
                    <span>•</span>
                    <span>Streak: <strong className="text-amber-400 font-bold">{user.streak} Days 🔥</strong></span>
                  </div>

                  <p className="text-xs text-txt-secondary max-w-xl pt-2 leading-relaxed italic">
                    "{user.bio}"
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 shrink-0">
                <Button
                  variant="cyan"
                  size="sm"
                  icon={Edit3}
                  onClick={() => setIsEditModalOpen(true)}
                >
                  Edit Profile
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  icon={copiedLink ? Check : Share2}
                  onClick={handleCopyLink}
                >
                  {copiedLink ? 'Copied' : 'Share'}
                </Button>
              </div>

            </div>

          </section>

          {/* -------------------------------------------------- */}
          {/* PROFILE STATISTICS (14 ANIMATED STAT CARDS)        */}
          {/* -------------------------------------------------- */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">Gamer Career Metrics</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Level</span>
                <span className="text-lg font-extrabold text-brand-cyan font-mono">Lvl 42</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Current XP</span>
                <span className="text-lg font-extrabold text-brand-purple font-mono">8,450</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Gold Coins</span>
                <span className="text-lg font-extrabold text-amber-400 font-mono">12,450</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Battle Points</span>
                <span className="text-lg font-extrabold text-purple-400 font-mono">3,820 BP</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Global Rank</span>
                <span className="text-lg font-extrabold text-brand-cyan font-mono">#14</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Win Rate</span>
                <span className="text-lg font-extrabold text-emerald-400 font-mono">75.0%</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Total Battles</span>
                <span className="text-lg font-extrabold text-txt-primary font-mono">248</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Wins</span>
                <span className="text-lg font-extrabold text-emerald-400 font-mono">186</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Losses</span>
                <span className="text-lg font-extrabold text-rose-400 font-mono">62</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Solved</span>
                <span className="text-lg font-extrabold text-brand-cyan font-mono">312</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Accuracy</span>
                <span className="text-lg font-extrabold text-purple-400 font-mono">94.0%</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Longest Streak</span>
                <span className="text-lg font-extrabold text-amber-400 font-mono">12 Wins</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Highest Combo</span>
                <span className="text-lg font-extrabold text-orange-400 font-mono">x12 🔥</span>
              </div>
              <div className="glass-panel p-3.5 rounded-2xl border border-white/10 text-center space-y-1">
                <span className="text-[10px] text-txt-muted block uppercase font-mono">Fav Language</span>
                <span className="text-xs font-bold text-brand-cyan font-mono mt-1 block">JS / C++</span>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------- */}
          {/* LEVEL PROGRESSION CARD                             */}
          {/* -------------------------------------------------- */}
          <Card title="Level Progression" subtitle="XP breakdown towards Level 43" icon={Sparkles}>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-txt-primary font-bold">Current Level: Level 42</span>
                <span className="text-brand-cyan font-bold">1,550 XP Needed for Level 43</span>
              </div>

              <ProgressBar progress={84.5} label="Level 42 Mastery" />

              <div className="p-4 rounded-2xl bg-surface-hover/50 border border-brand-purple/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-brand-purple/20 text-brand-purple border border-brand-purple/40">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-txt-primary">Upcoming Reward Unlock</h5>
                    <p className="text-[11px] text-txt-secondary">Radiant Avatar Frame + 500 Gold Coins</p>
                  </div>
                </div>
                <Badge variant="purple" size="sm">UNLOCKS L43</Badge>
              </div>
            </div>
          </Card>

          {/* -------------------------------------------------- */}
          {/* ACHIEVEMENTS GRID (UNLOCKED VS LOCKED)              */}
          {/* -------------------------------------------------- */}
          <Card title="Trophies & Achievements" subtitle="Unlocked gaming accomplishments" icon={Trophy}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {mockAchievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-4 rounded-2xl border flex items-start justify-between gap-3 transition-all ${
                    ach.unlocked
                      ? 'bg-surface-hover/70 border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.15)] text-txt-primary'
                      : 'bg-surface-hover/20 border-white/5 opacity-40'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2.5 rounded-xl ${ach.unlocked ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40' : 'bg-slate-800 text-slate-500'}`}>
                      {ach.unlocked ? <Trophy className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold">{ach.title}</h4>
                        <Badge variant={ach.unlocked ? 'cyan' : 'slate'} size="sm">{ach.category}</Badge>
                      </div>
                      <p className="text-[11px] text-txt-secondary mt-1">{ach.desc}</p>
                    </div>
                  </div>

                  <div>
                    {ach.unlocked ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <span className="text-[10px] font-mono text-txt-muted">{ach.progress}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* -------------------------------------------------- */}
          {/* COLLECTIBLE RANK BADGES SHOWCASE                   */}
          {/* -------------------------------------------------- */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">Collectible Rank Badges</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {rankTiersData.map((tier) => (
                <div
                  key={tier.name}
                  className={`p-3.5 rounded-2xl border text-center font-mono space-y-1 glass-panel hover:scale-105 transition-transform ${tier.border} ${tier.bg}`}
                >
                  <div className={`text-xs font-extrabold ${tier.color}`}>{tier.name}</div>
                  <div className="text-[10px] text-txt-muted">Collectible</div>
                </div>
              ))}
            </div>
          </section>

          {/* -------------------------------------------------- */}
          {/* SKILLS & PROGRAMMING STACK PROGRESS BARS           */}
          {/* -------------------------------------------------- */}
          <Card title="Skills & Algorithmic Mastery" subtitle="Engineered skill benchmarks" icon={Code}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillsData.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-txt-primary font-bold">{skill.name}</span>
                    <span className="text-brand-cyan font-bold">{skill.level}%</span>
                  </div>
                  <ProgressBar progress={skill.level} />
                </div>
              ))}
            </div>
          </Card>

          {/* -------------------------------------------------- */}
          {/* GAMER INVENTORY (UI PLACEHOLDERS)                  */}
          {/* -------------------------------------------------- */}
          <Card title="Gamer Cosmetics Inventory" subtitle="Avatars, Frames, Themes & Titles" icon={Sparkles}>
            <div className="space-y-4">
              
              {/* Inventory Tabs */}
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                {['frames', 'titles', 'themes', 'effects'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setInventoryTab(tab)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                      inventoryTab === tab ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40' : 'text-txt-secondary hover:text-txt-primary'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Inventory Items Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {inventoryItems[inventoryTab]?.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border text-center space-y-2 glass-panel transition-all ${
                      item.unlocked ? 'border-brand-cyan/40 bg-surface-hover/60' : 'border-white/5 opacity-40'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full mx-auto bg-surface-hover flex items-center justify-center border border-white/10">
                      {item.unlocked ? <Sparkles className="w-5 h-5 text-brand-cyan" /> : <Lock className="w-5 h-5 text-slate-500" />}
                    </div>
                    <h5 className="text-xs font-bold text-txt-primary">{item.name}</h5>
                    <Badge variant={item.unlocked ? 'cyan' : 'slate'} size="sm">
                      {item.unlocked ? 'EQUIPPED' : 'LOCKED'}
                    </Badge>
                  </div>
                ))}
              </div>

            </div>
          </Card>

          {/* -------------------------------------------------- */}
          {/* RECENT MATCH HISTORY TIMELINE                      */}
          {/* -------------------------------------------------- */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">Recent Battle History</h3>

            <div className="space-y-3">
              {mockRecentMatches.map((match) => (
                <div
                  key={match.id}
                  className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-brand-cyan/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <Avatar size="md" rank={match.opponentRank} status="online" name={match.opponent} />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-txt-primary">vs {match.opponent}</h4>
                        <Badge variant={match.difficulty === 'Radiant' ? 'purple' : 'cyan'} size="sm">
                          {match.difficulty}
                        </Badge>
                      </div>
                      <p className="text-xs text-txt-muted font-mono mt-0.5">Score: {match.score}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center font-mono">
                    <div className="text-right">
                      <Badge variant={match.result === 'Victory' ? 'emerald' : 'rose'} size="sm">
                        {match.result}
                      </Badge>
                      <p className="text-[11px] text-txt-secondary mt-1">
                        +{match.xpEarned} XP • +{match.bpEarned} BP
                      </p>
                    </div>
                    <span className="text-[11px] text-txt-muted whitespace-nowrap">{match.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* -------------------------------------------------- */}
          {/* SOCIAL SECTION (FRIENDS & FOLLOWERS)               */}
          {/* -------------------------------------------------- */}
          <Card title="Social Connections & Community" subtitle="Gamer network breakdown" icon={Users}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-1">
                <span className="text-xl font-extrabold font-mono text-brand-cyan">{user.friends}</span>
                <span className="text-xs font-bold text-txt-secondary block">Friends</span>
              </div>
              <div className="p-4 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-1">
                <span className="text-xl font-extrabold font-mono text-brand-purple">{user.followers.toLocaleString()}</span>
                <span className="text-xs font-bold text-txt-secondary block">Followers</span>
              </div>
              <div className="p-4 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-1">
                <span className="text-xl font-extrabold font-mono text-emerald-400">{user.following}</span>
                <span className="text-xs font-bold text-txt-secondary block">Following</span>
              </div>
            </div>
          </Card>

        </main>

        {/* ---------------------------------------------------- */}
        {/* RIGHT SIDEBAR PANEL                                  */}
        {/* ---------------------------------------------------- */}
        <aside className="w-full lg:w-80 space-y-6 shrink-0">
          
          {/* Season 01 Info */}
          <div className="glass-panel p-5 rounded-3xl border border-brand-cyan/30 space-y-3">
            <Badge variant="cyan" pulse icon={Trophy}>SEASON 01 ACTIVE</Badge>
            <h4 className="text-sm font-bold text-txt-primary">Competitive Season 01</h4>
            <p className="text-xs text-txt-secondary leading-relaxed">
              Season ends in 14 days. Reach Radiant Top 10 to claim the exclusive Season 01 Champion Title.
            </p>
          </div>

          {/* Player Activity Feed */}
          <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-txt-primary font-mono">Recent Activity</h4>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-surface-hover/50 border border-white/5 space-y-1">
                <span className="text-emerald-400 font-bold block">✔ Completed Daily Challenge</span>
                <span className="text-[10px] text-txt-muted">Earned +200 XP & 50 Gold • 1h ago</span>
              </div>
              <div className="p-2.5 rounded-xl bg-surface-hover/50 border border-white/5 space-y-1">
                <span className="text-brand-purple font-bold block">⭐ Reached Level 42</span>
                <span className="text-[10px] text-txt-muted">Unlocked Radiant Architect Title • Yesterday</span>
              </div>
              <div className="p-2.5 rounded-xl bg-surface-hover/50 border border-white/5 space-y-1">
                <span className="text-brand-cyan font-bold block">⚔️ Won Against Claude 3.7 AI</span>
                <span className="text-[10px] text-txt-muted">Victory (+250 XP, Combo x3) • 2 days ago</span>
              </div>
            </div>
          </div>

          {/* Motivational Gamer Quote */}
          <div className="p-5 rounded-3xl bg-gradient-to-tr from-brand-cyan/15 to-brand-purple/15 border border-brand-cyan/40 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-cyan">
              <Flame className="w-4 h-4" />
              <span>Gamer Creed</span>
            </div>
            <p className="text-xs text-txt-secondary leading-relaxed italic">
              "Lines of code are written in seconds; optimized algorithms endure forever."
            </p>
          </div>

        </aside>

      </div>

      {/* ---------------------------------------------------- */}
      {/* EDIT PROFILE MODAL                                   */}
      {/* ---------------------------------------------------- */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Player Profile"
        subtitle="Customize your gamer tag & bio"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="cyan" onClick={handleSaveProfile}>
              Save Changes
            </Button>
          </>
        }
      >
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <Input
            label="Gamer Tag"
            value={editForm.tag}
            onChange={(e) => setEditForm({ ...editForm, tag: e.target.value })}
          />

          <Input
            label="Favorite Languages"
            value={editForm.favLanguage}
            onChange={(e) => setEditForm({ ...editForm, favLanguage: e.target.value })}
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-txt-secondary uppercase tracking-wider">Bio Quote</label>
            <textarea
              rows={3}
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              className="w-full bg-surface-hover/50 text-txt-primary text-sm rounded-xl p-3 border border-slate-700/50 focus:outline-none focus:border-brand-cyan"
            />
          </div>
        </form>
      </Modal>

    </div>
  );
}
