import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Trophy,
  Flame,
  Code,
  Bot,
  Zap,
  Coins,
  Search,
  CheckCircle2,
  Lock,
  Sparkles,
  Filter,
  Star,
  Shield,
  Target,
  Crown,
} from 'lucide-react';
import { Button, Card, Badge, ProgressBar, Input, Modal } from '../ui';
import { useToast } from '../../context/ToastContext';

const extendedAchievements = [
  {
    id: 'a1',
    title: 'First Victory',
    desc: 'Win your first 1v1 AI coding battle in the arena',
    unlocked: true,
    progress: 100,
    current: 1,
    total: 1,
    category: 'Combat',
    rarity: 'Common',
    xpReward: 150,
    coinReward: 50,
    icon: Trophy,
    unlockDate: 'Jan 15, 2026',
  },
  {
    id: 'a2',
    title: '100 Solved',
    desc: 'Solve 100 algorithmic challenges with passing test suites',
    unlocked: true,
    progress: 100,
    current: 100,
    total: 100,
    category: 'Mastery',
    rarity: 'Rare',
    xpReward: 500,
    coinReward: 200,
    icon: Code,
    unlockDate: 'Jan 20, 2026',
  },
  {
    id: 'a3',
    title: 'Win Streak Master',
    desc: 'Achieve a 10+ match win streak in competitive play',
    unlocked: true,
    progress: 100,
    current: 10,
    total: 10,
    category: 'Streak',
    rarity: 'Epic',
    xpReward: 750,
    coinReward: 350,
    icon: Flame,
    unlockDate: 'Jan 24, 2026',
  },
  {
    id: 'a4',
    title: 'AI Slayer',
    desc: 'Defeat a Radiant-tier AI Opponent in under 60 seconds',
    unlocked: true,
    progress: 100,
    current: 1,
    total: 1,
    category: 'Rank',
    rarity: 'Legendary',
    xpReward: 1000,
    coinReward: 500,
    icon: Bot,
    unlockDate: 'Jan 25, 2026',
  },
  {
    id: 'a5',
    title: 'Master Coder',
    desc: 'Solve 500 algorithmic challenges with 95%+ accuracy',
    unlocked: false,
    progress: 62.4,
    current: 312,
    total: 500,
    category: 'Mastery',
    rarity: 'Legendary',
    xpReward: 1500,
    coinReward: 750,
    icon: Award,
    unlockDate: null,
  },
  {
    id: 'a6',
    title: 'Speed Demon',
    desc: 'Complete a battle with 100% accuracy in less than 2 minutes',
    unlocked: true,
    progress: 100,
    current: 1,
    total: 1,
    category: 'Special',
    rarity: 'Rare',
    xpReward: 350,
    coinReward: 150,
    icon: Zap,
    unlockDate: 'Jan 18, 2026',
  },
  {
    id: 'a7',
    title: 'Perfect Accuracy',
    desc: 'Score 100% accuracy across 5 consecutive matches',
    unlocked: false,
    progress: 80,
    current: 4,
    total: 5,
    category: 'Streak',
    rarity: 'Epic',
    xpReward: 800,
    coinReward: 400,
    icon: Target,
    unlockDate: null,
  },
  {
    id: 'a8',
    title: 'Radiant King',
    desc: 'Climb to Top 10 on the Global Leaderboard',
    unlocked: false,
    progress: 71.4,
    current: 14,
    total: 10,
    category: 'Rank',
    rarity: 'Radiant',
    xpReward: 2500,
    coinReward: 1200,
    icon: Crown,
    unlockDate: null,
  },
  {
    id: 'a9',
    title: 'Polyglot Developer',
    desc: 'Win duels in 4 different programming languages',
    unlocked: true,
    progress: 100,
    current: 4,
    total: 4,
    category: 'Special',
    rarity: 'Epic',
    xpReward: 600,
    coinReward: 250,
    icon: Sparkles,
    unlockDate: 'Jan 22, 2026',
  },
];

export function AchievementsMain() {
  const { addToast } = useToast();
  const [achievements, setAchievements] = useState(extendedAchievements);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All'); // 'All' | 'Unlocked' | 'Locked'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAchievementModal, setActiveAchievementModal] = useState(null);

  const categories = ['All', 'Combat', 'Mastery', 'Streak', 'Rank', 'Special'];

  // Filtered achievements logic
  const filteredAchievements = achievements.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesStatus =
      statusFilter === 'All'
        ? true
        : statusFilter === 'Unlocked'
        ? item.unlocked
        : !item.unlocked;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  const totalUnlocked = achievements.filter((a) => a.unlocked).length;
  const completionPercentage = Math.round(
    (totalUnlocked / achievements.length) * 100
  );

  const getRarityBadge = (rarity) => {
    switch (rarity) {
      case 'Radiant':
        return { variant: 'amber', glow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)] border-amber-400' };
      case 'Legendary':
        return { variant: 'purple', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)] border-purple-500' };
      case 'Epic':
        return { variant: 'cyan', glow: 'shadow-[0_0_15px_rgba(0,240,255,0.25)] border-brand-cyan' };
      case 'Rare':
        return { variant: 'emerald', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.2)] border-emerald-400' };
      default:
        return { variant: 'slate', glow: 'border-slate-700' };
    }
  };

  return (
    <div className="space-y-8">
      {/* ---------------------------------------------------- */}
      {/* HEADER BANNER & PROGRESS SUMMARY                      */}
      {/* ---------------------------------------------------- */}
      <section className="relative rounded-3xl overflow-hidden glass-panel border border-brand-cyan/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <Badge variant="cyan" pulse icon={Award}>
              CAREER TROPHIES
            </Badge>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Player <span className="gradient-text-cyan">Achievements</span> 🏆
            </h1>

            <p className="text-xs sm:text-sm text-txt-secondary leading-relaxed">
              Unlock prestigious gaming badges, claim XP bonuses, and showcase your algorithmic mastery on your profile.
            </p>
          </div>

          {/* Progress Card */}
          <div className="w-full sm:w-72 glass-panel p-5 rounded-2xl border border-brand-cyan/30 space-y-3 shrink-0">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-txt-primary font-bold">Trophy Completion</span>
              <span className="text-brand-cyan font-bold">
                {totalUnlocked} / {achievements.length} ({completionPercentage}%)
              </span>
            </div>
            <ProgressBar progress={completionPercentage} />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* SEARCH, CATEGORY & STATUS FILTER BAR                 */}
      {/* ---------------------------------------------------- */}
      <div className="glass-panel p-4 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 bg-surface-hover/50 p-1.5 rounded-2xl border border-slate-800/60 w-full md:w-auto overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap
                ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 text-brand-cyan border border-brand-cyan/40 shadow-sm'
                    : 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover/80'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status Toggle & Search */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-1 bg-surface-hover/50 p-1 rounded-xl border border-slate-800/60">
            {['All', 'Unlocked', 'Locked'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  statusFilter === st
                    ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40'
                    : 'text-txt-muted hover:text-txt-primary'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="w-full md:w-56">
            <Input
              placeholder="Search trophies..."
              icon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="py-1.5 text-xs bg-surface-hover/40"
            />
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* ACHIEVEMENTS GRID CARDS                              */}
      {/* ---------------------------------------------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredAchievements.map((ach, idx) => {
          const Icon = ach.icon;
          const rarityStyle = getRarityBadge(ach.rarity);

          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              onClick={() => setActiveAchievementModal(ach)}
              className={`
                glass-panel p-5 rounded-3xl border transition-all cursor-pointer space-y-4 relative overflow-hidden group
                ${
                  ach.unlocked
                    ? `${rarityStyle.glow} hover:-translate-y-1`
                    : 'border-white/5 opacity-60 hover:opacity-90'
                }
              `}
            >
              {/* Top Badge Header */}
              <div className="flex items-center justify-between">
                <Badge variant={rarityStyle.variant} size="sm">
                  {ach.rarity}
                </Badge>
                <span className="text-[10px] font-mono text-txt-muted">
                  {ach.category}
                </span>
              </div>

              {/* Achievement Body */}
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-2xl border shrink-0 transition-transform group-hover:scale-110 ${
                    ach.unlocked
                      ? 'bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border-brand-cyan/40 text-brand-cyan shadow-md'
                      : 'bg-surface-hover border-white/10 text-slate-500'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-txt-primary truncate">
                      {ach.title}
                    </h3>
                    {ach.unlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-txt-secondary line-clamp-2 leading-relaxed">
                    {ach.desc}
                  </p>
                </div>
              </div>

              {/* Progress Bar or Completion Status */}
              {!ach.unlocked ? (
                <div className="space-y-1.5 pt-2 border-t border-white/5">
                  <div className="flex justify-between items-center text-[10px] font-mono text-txt-muted">
                    <span>PROGRESS</span>
                    <span>
                      {ach.current} / {ach.total}
                    </span>
                  </div>
                  <ProgressBar progress={ach.progress} />
                </div>
              ) : (
                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] font-mono">
                  <span className="text-emerald-400 font-bold">UNLOCKED</span>
                  <span className="text-txt-muted">{ach.unlockDate}</span>
                </div>
              )}

              {/* Reward Pills */}
              <div className="flex items-center gap-2 pt-1 font-mono text-xs">
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 font-bold">
                  <Zap className="w-3.5 h-3.5" />
                  <span>+{ach.xpReward} XP</span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold">
                  <Coins className="w-3.5 h-3.5" />
                  <span>+{ach.coinReward} Gold</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ---------------------------------------------------- */}
      {/* ACHIEVEMENT PREVIEW & CLAIM MODAL                    */}
      {/* ---------------------------------------------------- */}
      <Modal
        isOpen={Boolean(activeAchievementModal)}
        onClose={() => setActiveAchievementModal(null)}
        title={activeAchievementModal?.title || 'Achievement Details'}
        subtitle={`Rarity: ${activeAchievementModal?.rarity || ''}`}
        footer={
          <Button variant="cyan" onClick={() => setActiveAchievementModal(null)}>
            Close Details
          </Button>
        }
      >
        {activeAchievementModal && (
          <div className="space-y-4 py-2 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="p-4 rounded-3xl bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan shadow-lg">
                <activeAchievementModal.icon className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-lg font-extrabold text-txt-primary">
                    {activeAchievementModal.title}
                  </h3>
                  <Badge
                    variant={
                      activeAchievementModal.unlocked ? 'emerald' : 'slate'
                    }
                    size="sm"
                  >
                    {activeAchievementModal.unlocked ? 'UNLOCKED' : 'LOCKED'}
                  </Badge>
                </div>
                <p className="text-xs text-txt-secondary">
                  {activeAchievementModal.desc}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-surface-hover/60 border border-white/10 space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-txt-muted">Category:</span>
                <span className="text-brand-cyan font-bold">
                  {activeAchievementModal.category}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-txt-muted">XP Reward:</span>
                <span className="text-purple-400 font-bold">
                  +{activeAchievementModal.xpReward} XP
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-txt-muted">Coin Reward:</span>
                <span className="text-amber-400 font-bold">
                  +{activeAchievementModal.coinReward} Gold
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
