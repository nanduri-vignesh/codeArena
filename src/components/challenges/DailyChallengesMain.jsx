import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Flame,
  Zap,
  Coins,
  Clock,
  CheckCircle2,
  Gift,
  Target,
  Sparkles,
  Swords,
  Code,
  Award,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, Badge, ProgressBar } from '../ui';
import { useToast } from '../../context/ToastContext';

const initialMissions = [
  {
    id: 'm1',
    title: 'Complete 3 AI Arena Battles',
    desc: 'Participate and complete 3 full 1v1 coding duels in the arena',
    difficulty: 'EASY',
    progress: 3,
    total: 3,
    claimed: true,
    xp: 150,
    coins: 50,
    bp: 20,
    chest: null,
  },
  {
    id: 'm2',
    title: 'Solve 10 Algorithmic Questions',
    desc: 'Correctly solve 10 questions across any match or practice mode',
    difficulty: 'MEDIUM',
    progress: 7,
    total: 10,
    claimed: false,
    xp: 300,
    coins: 100,
    bp: 40,
    chest: null,
  },
  {
    id: 'm3',
    title: 'Win 2 Matches with 90%+ Accuracy',
    desc: 'Achieve high precision solutions in competitive duel mode',
    difficulty: 'HARD',
    progress: 2,
    total: 2,
    claimed: false,
    xp: 450,
    coins: 200,
    bp: 60,
    chest: 'Rare Cyber Chest',
  },
  {
    id: 'm4',
    title: 'Maintain a 5x Combo in a Single Duel',
    desc: 'Answer 5 questions consecutively without any errors',
    difficulty: 'RADIANT',
    progress: 5,
    total: 5,
    claimed: false,
    xp: 600,
    coins: 300,
    bp: 100,
    chest: 'Radiant Loot Box',
  },
  {
    id: 'm5',
    title: 'Earn 1,000 Total XP Today',
    desc: 'Accumulate XP from daily battles, missions, and achievements',
    difficulty: 'MEDIUM',
    progress: 850,
    total: 1000,
    claimed: false,
    xp: 250,
    coins: 150,
    bp: 30,
    chest: null,
  },
];

const streakDays = [
  { day: 1, label: 'Mon', xp: 50, coins: 20, claimed: true },
  { day: 2, label: 'Tue', xp: 100, coins: 40, claimed: true },
  { day: 3, label: 'Wed', xp: 150, coins: 60, claimed: true },
  { day: 4, label: 'Thu', xp: 200, coins: 80, claimed: true },
  { day: 5, label: 'Fri', xp: 250, coins: 100, claimed: true },
  { day: 6, label: 'Sat', xp: 300, coins: 150, claimed: true },
  { day: 7, label: 'Sun', xp: 500, coins: 300, claimed: true, isBonus: true },
];

export function DailyChallengesMain() {
  const { addToast } = useToast();
  const [missions, setMissions] = useState(initialMissions);

  // Live countdown timer state (hours, mins, secs until midnight reset)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, mins: 32, secs: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: 59, secs: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, mins: 59, secs: 59 };
        return { hours: 23, mins: 59, secs: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClaim = (missionId) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id === missionId) {
          addToast(`Claimed reward: +${m.xp} XP & ${m.coins} Gold!`, 'success');
          return { ...m, claimed: true };
        }
        return m;
      })
    );
  };

  const completedCount = missions.filter((m) => m.progress >= m.total).length;
  const overallProgress = Math.round((completedCount / missions.length) * 100);

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty) {
      case 'RADIANT':
        return { variant: 'amber', label: 'RADIANT' };
      case 'HARD':
        return { variant: 'rose', label: 'HARD' };
      case 'MEDIUM':
        return { variant: 'purple', label: 'MEDIUM' };
      default:
        return { variant: 'cyan', label: 'EASY' };
    }
  };

  return (
    <div className="space-y-8">
      {/* ---------------------------------------------------- */}
      {/* HEADER BANNER & RESET COUNTDOWN TIMER                 */}
      {/* ---------------------------------------------------- */}
      <section className="relative rounded-3xl overflow-hidden glass-panel border border-brand-cyan/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <Badge variant="cyan" pulse icon={Calendar}>
                DAILY MISSIONS RESET
              </Badge>
              <Badge variant="amber">2X XP EVENT ACTIVE</Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Daily <span className="gradient-text-cyan">Challenges</span> 🎯
            </h1>

            <p className="text-xs sm:text-sm text-txt-secondary leading-relaxed">
              Complete daily coding quests, keep your 7-day streak alive, and claim rare loot chests.
            </p>
          </div>

          {/* Live Countdown Timer Card */}
          <div className="glass-panel p-5 rounded-2xl border border-brand-cyan/40 text-center space-y-2 shrink-0">
            <div className="flex items-center justify-center gap-1.5 text-xs font-mono text-txt-muted">
              <Clock className="w-4 h-4 text-brand-cyan animate-pulse" />
              <span>NEXT RESET IN</span>
            </div>

            <div className="flex items-center gap-2 font-mono font-extrabold text-xl sm:text-2xl text-brand-cyan justify-center">
              <span className="px-2.5 py-1 rounded-xl bg-surface-hover border border-white/10">
                {String(timeLeft.hours).padStart(2, '0')}h
              </span>
              <span>:</span>
              <span className="px-2.5 py-1 rounded-xl bg-surface-hover border border-white/10">
                {String(timeLeft.mins).padStart(2, '0')}m
              </span>
              <span>:</span>
              <span className="px-2.5 py-1 rounded-xl bg-surface-hover border border-white/10 text-brand-purple">
                {String(timeLeft.secs).padStart(2, '0')}s
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 7-DAY STREAK TRACKER BAR                             */}
      {/* ---------------------------------------------------- */}
      <Card title="7-Day Login & Duel Streak" subtitle="Claim bonus daily rewards" icon={Flame}>
        <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
          {streakDays.map((day) => (
            <div
              key={day.day}
              className={`p-3.5 rounded-2xl border text-center space-y-2 glass-panel transition-all ${
                day.isBonus
                  ? 'border-amber-400/60 bg-amber-500/10 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                  : day.claimed
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-white/5 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-txt-muted">
                <span>Day {day.day}</span>
                {day.claimed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </div>

              <div className="font-extrabold text-sm text-txt-primary">{day.label}</div>

              <div className="space-y-0.5 text-[10px] font-mono">
                <div className="text-purple-400 font-bold">+{day.xp} XP</div>
                <div className="text-amber-400 font-bold">+{day.coins} Gold</div>
              </div>

              {day.isBonus && (
                <Badge variant="amber" size="sm" className="w-full justify-center">
                  7D BONUS
                </Badge>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* ---------------------------------------------------- */}
      {/* OVERALL DAILY MISSIONS PROGRESS BAR                  */}
      {/* ---------------------------------------------------- */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
        <div className="flex justify-between items-center text-xs font-mono">
          <span className="text-txt-primary font-bold">Daily Completion Progress</span>
          <span className="text-brand-cyan font-bold">
            {completedCount} / {missions.length} Missions Completed
          </span>
        </div>
        <ProgressBar progress={overallProgress} />
      </div>

      {/* ---------------------------------------------------- */}
      {/* DAILY MISSIONS LIST                                  */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">
            Today's Active Missions
          </h3>
          <Link to="/arena" className="text-xs font-mono text-brand-cyan hover:underline">
            Go to Arena →
          </Link>
        </div>

        <div className="space-y-4">
          {missions.map((mission, idx) => {
            const isCompleted = mission.progress >= mission.total;
            const diffStyle = getDifficultyBadge(mission.difficulty);

            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`
                  glass-panel p-5 rounded-3xl border transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5
                  ${
                    mission.claimed
                      ? 'border-emerald-500/30 bg-surface-hover/30'
                      : isCompleted
                      ? 'border-brand-cyan/50 shadow-[0_0_20px_rgba(0,240,255,0.15)]'
                      : 'border-white/10 hover:border-white/20'
                  }
                `}
              >
                {/* Mission Details */}
                <div className="space-y-2 flex-1 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={diffStyle.variant} size="sm">
                      {diffStyle.label}
                    </Badge>
                    <h4 className="text-base font-bold text-txt-primary">{mission.title}</h4>
                  </div>
                  <p className="text-xs text-txt-secondary leading-relaxed">{mission.desc}</p>

                  <div className="w-full sm:w-80 pt-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-txt-muted mb-1">
                      <span>PROGRESS</span>
                      <span>
                        {mission.progress} / {mission.total}
                      </span>
                    </div>
                    <ProgressBar progress={(mission.progress / mission.total) * 100} />
                  </div>
                </div>

                {/* Rewards & Claim Button */}
                <div className="flex flex-wrap items-center gap-4 self-end lg:self-center">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 font-bold">
                      <Zap className="w-4 h-4" />
                      <span>+{mission.xp} XP</span>
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold">
                      <Coins className="w-4 h-4" />
                      <span>+{mission.coins} Gold</span>
                    </div>
                    {mission.chest && (
                      <Badge variant="amber" size="sm" icon={Gift}>
                        {mission.chest}
                      </Badge>
                    )}
                  </div>

                  {/* Button state */}
                  {mission.claimed ? (
                    <Button variant="secondary" size="sm" isDisabled icon={CheckCircle2}>
                      Claimed
                    </Button>
                  ) : isCompleted ? (
                    <Button
                      variant="cyan"
                      size="sm"
                      icon={Gift}
                      onClick={() => handleClaim(mission.id)}
                    >
                      Claim Reward
                    </Button>
                  ) : (
                    <Link to="/arena">
                      <Button variant="outline" size="sm" icon={Swords}>
                        Go to Duel
                      </Button>
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
