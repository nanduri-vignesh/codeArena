import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Swords,
  Target,
  Code,
  Trophy,
  Flame,
  Zap,
  Shield,
  Sparkles,
  Award,
  CheckCircle2,
  Lock,
  ArrowRight,
  Play,
  Bot,
  Coins,
  Star,
  Clock,
  BookOpen,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, Avatar, Badge, ProgressBar } from '../ui';
import {
  mockUserData,
  mockUserStats,
  mockRecentMatches,
  mockDailyMissions,
  mockAchievements,
} from '../../data/mockData';

export function DashboardMain() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('code_arena_user');
    return stored ? JSON.parse(stored) : mockUserData;
  });
  const [missions, setMissions] = useState(mockDailyMissions);

  // Getting started checklist state
  const [onboardingSteps, setOnboardingSteps] = useState([
    { id: 1, title: 'Welcome to Code Arena! Set up your Gamer Tag', path: '/profile', done: true },
    { id: 2, title: 'Play your first 1v1 AI Battle in the Arena', path: '/arena', done: false },
    { id: 3, title: 'Check your global ELO ranking on the Leaderboard', path: '/leaderboard', done: true },
    { id: 4, title: 'Customize your theme in System Settings', path: '/settings', done: false },
  ]);

  const getStatIcon = (iconName) => {
    switch (iconName) {
      case 'Swords': return Swords;
      case 'Trophy': return Trophy;
      case 'Shield': return Shield;
      case 'Zap': return Zap;
      case 'Flame': return Flame;
      case 'Code': return Code;
      case 'Target': return Target;
      case 'Sparkles': return Sparkles;
      default: return Zap;
    }
  };

  return (
    <div className="space-y-8">
      
      {/* ---------------------------------------------------- */}
      {/* WELCOME HERO SECTION                                 */}
      {/* ---------------------------------------------------- */}
      <section className="relative rounded-3xl overflow-hidden glass-panel border border-brand-cyan/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <Badge variant="cyan" pulse icon={Sparkles}>
                ONLINE MATCHMAKING READY
              </Badge>
              <Badge variant="purple">SEASON 01</Badge>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Welcome back, <span className="gradient-text-cyan">{user.name}</span> 👋
            </h1>

            <p className="text-xs sm:text-sm text-txt-secondary leading-relaxed">
              Ready for your next coding battle? 2,481 developers are active in the arena right now.
            </p>
          </div>

          {/* Right Banner Action */}
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/arena">
              <Button variant="cyan" size="lg" icon={Swords}>
                Start Instant Match
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* GETTING STARTED ONBOARDING CHECKLIST                 */}
      {/* ---------------------------------------------------- */}
      <section className="glass-panel p-6 rounded-3xl border border-brand-cyan/30 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-cyan" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-txt-primary font-mono">
              Getting Started Checklist
            </h3>
          </div>
          <Badge variant="cyan" size="sm">2 / 4 COMPLETED</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {onboardingSteps.map((step) => (
            <Link
              key={step.id}
              to={step.path}
              className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                step.done
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-surface-hover/50 border-white/10 hover:border-brand-cyan/40 text-txt-primary'
              }`}
            >
              <div className="flex items-center gap-2.5 text-xs font-semibold">
                <CheckCircle2 className={`w-4 h-4 shrink-0 ${step.done ? 'text-emerald-400' : 'text-slate-600'}`} />
                <span>{step.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0 text-txt-muted" />
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* PLAYER PROFILE CARD (GLOWING ANIMATED BORDER)        */}
      {/* ---------------------------------------------------- */}
      <div className="relative rounded-3xl p-0.5 bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-cyan bg-[length:200%_auto] animate-pulse shadow-[0_0_30px_rgba(0,240,255,0.25)]">
        <div className="glass-panel rounded-[23px] p-6 bg-bg-surface/95 flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Avatar & Rank Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <Avatar size="xl" rank={user.rank} status="online" name={user.name} />
            
            <div className="space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h2 className="text-xl font-bold text-txt-primary">{user.username}</h2>
                <Badge variant="cyan" size="sm">Radiant #14</Badge>
              </div>
              <p className="text-xs text-brand-purple font-mono font-bold">{user.title}</p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs font-mono text-txt-muted">
                <span>Streak: <strong className="text-amber-400 font-bold">{user.streak} Days 🔥</strong></span>
                <span>•</span>
                <span>Global Rank: <strong className="text-brand-cyan font-bold">#{user.globalRank}</strong></span>
              </div>
            </div>
          </div>

          {/* Level & Currency Badges */}
          <div className="w-full lg:w-72 space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-txt-secondary font-bold">Level {user.level} Progress</span>
              <span className="text-brand-cyan font-bold">{user.currentXP} / {user.maxXP} XP</span>
            </div>
            
            <ProgressBar progress={(user.currentXP / user.maxXP) * 100} />

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400">
                <Coins className="w-4 h-4" />
                <span>{user.coins.toLocaleString()} Gold</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-purple-400">
                <Zap className="w-4 h-4" />
                <span>{user.battlePoints.toLocaleString()} BP</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* QUICK ACTIONS (4 LARGE CARDS)                        */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">Quick Arena Actions</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1 */}
          <Link to="/arena">
            <Card
              hoverable
              className="group border-brand-cyan/30 hover:border-brand-cyan shadow-[0_0_20px_rgba(0,240,255,0.15)] h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="p-3 rounded-2xl bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30 w-fit group-hover:scale-110 transition-transform">
                  <Swords className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-txt-primary group-hover:text-brand-cyan transition-colors">Start Battle</h4>
                    <Badge variant="cyan" size="sm">LIVE</Badge>
                  </div>
                  <p className="text-xs text-txt-secondary mt-1">Jump into instant 1v1 AI coding duel under pressure.</p>
                </div>
              </div>
            </Card>
          </Link>

          {/* Card 2 */}
          <Link to="/daily-challenges">
            <Card
              hoverable
              className="group border-purple-500/30 hover:border-purple-400 shadow-[0_0_20px_rgba(139,92,246,0.15)] h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/15 text-purple-400 border border-purple-500/30 w-fit group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-txt-primary group-hover:text-purple-400 transition-colors">Daily Challenge</h4>
                    <Badge variant="purple" size="sm">2X XP</Badge>
                  </div>
                  <p className="text-xs text-txt-secondary mt-1">Solve today's featured algorithmic mission for bonus rewards.</p>
                </div>
              </div>
            </Card>
          </Link>

          {/* Card 3 */}
          <Link to="/achievements">
            <Card
              hoverable
              className="group border-emerald-500/30 hover:border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.15)] h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 w-fit group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-txt-primary group-hover:text-emerald-400 transition-colors">Achievements</h4>
                    <Badge variant="emerald" size="sm">TROPHIES</Badge>
                  </div>
                  <p className="text-xs text-txt-secondary mt-1">Unlock prestigious gaming badges and claim XP bonuses.</p>
                </div>
              </div>
            </Card>
          </Link>

          {/* Card 4 */}
          <Link to="/leaderboard">
            <Card
              hoverable
              className="group border-amber-500/30 hover:border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.15)] h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400 border border-amber-500/30 w-fit group-hover:scale-110 transition-transform">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-txt-primary group-hover:text-amber-400 transition-colors">Leaderboard</h4>
                    <Badge variant="amber" size="sm">TOP 100</Badge>
                  </div>
                  <p className="text-xs text-txt-secondary mt-1">Climb seasonal global rankings and track your rival coders.</p>
                </div>
              </div>
            </Card>
          </Link>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* PLAYER STATISTICS GRID (8 ANIMATED STAT CARDS)       */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">Player Performance Metrics</h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {mockUserStats.map((stat, idx) => {
            const Icon = getStatIcon(stat.icon);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-brand-cyan/40 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-txt-muted">{stat.label}</span>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="mt-3">
                  <span className="text-xl sm:text-2xl font-extrabold font-mono text-txt-primary">{stat.value}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* RECENT MATCHES TIMELINE                              */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">Recent Match Timeline</h3>
          <Link to="/profile" className="text-xs font-mono text-brand-cyan cursor-pointer hover:underline">
            View All History →
          </Link>
        </div>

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

              <div className="flex items-center gap-4 self-end sm:self-center">
                <div className="text-right">
                  <Badge variant={match.result === 'Victory' ? 'emerald' : 'rose'} size="sm">
                    {match.result}
                  </Badge>
                  <p className="text-[11px] text-txt-secondary font-mono mt-1">
                    +{match.xpEarned} XP • +{match.bpEarned} BP
                  </p>
                </div>
                <span className="text-[11px] text-txt-muted font-mono whitespace-nowrap">{match.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
