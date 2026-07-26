import React from 'react';
import { Swords, Trophy, Bot, Code } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { Avatar } from './Avatar';
import { Badge } from './Badge';

export function Navbar({ className = '' }) {
  const location = useLocation();

  const navItems = [
    { id: 'arenas', label: 'Arenas', icon: Swords, path: '/arena' },
    { id: 'leaderboard', label: 'Rankings', icon: Trophy, path: '/leaderboard' },
    { id: 'dashboard', label: 'Dashboard', icon: Bot, path: '/dashboard' },
  ];

  return (
    <header className={`sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all">
            <Swords className="w-5 h-5 text-brand-cyan group-hover:rotate-12 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-wider text-txt-primary">CODE</span>
              <span className="font-extrabold text-lg tracking-wider gradient-text-cyan">ARENA</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase font-mono text-txt-muted -mt-1">AI Coding Battle</p>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center gap-1 bg-surface-hover/50 p-1.5 rounded-2xl border border-slate-800/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`
                  flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer select-none
                  ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 text-brand-cyan border border-brand-cyan/40 shadow-[0_0_12px_rgba(0,240,255,0.25)]'
                      : 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover/80'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Status Pill, Theme Toggle & User Profile Pill */}
        <div className="flex items-center gap-3">
          
          {/* Live Matchmaking Status Pill */}
          <Link to="/arena" className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-400 transition-colors">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-bold text-emerald-400 font-mono">2,481 Live Battles</span>
          </Link>

          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* User Profile Pill */}
          <Link to="/profile" className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl glass-panel hover:border-brand-cyan/40 transition-all cursor-pointer group">
            <Avatar size="sm" rank="radiant" status="online" name="Vignesh" />
            <div className="hidden sm:block text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-txt-primary group-hover:text-brand-cyan transition-colors">Vignesh_Dev</span>
                <Badge variant="cyan" size="sm">Radiant</Badge>
              </div>
              <p className="text-[10px] text-txt-muted font-mono">2,850 ELO</p>
            </div>
          </Link>

        </div>

      </div>
    </header>
  );
}
