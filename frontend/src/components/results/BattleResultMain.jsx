import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Swords,
  Zap,
  Coins,
  Flame,
  Target,
  Clock,
  ShieldAlert,
  CheckCircle2,
  RotateCcw,
  LayoutDashboard,
  Sparkles,
  Award,
  Star,
  ArrowRight,
  Share2,
  Check,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Card, Badge, Avatar, Confetti } from '../ui';

export function BattleResultMain() {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  // Read state from location or fallback to default victory state
  const battleState = location.state || {};
  const [isVictory, setIsVictory] = useState(
    battleState.victory !== undefined ? battleState.victory : true
  );

  const stats = {
    xp: battleState.xp || (isVictory ? 450 : 75),
    coins: battleState.coins || (isVictory ? 250 : 40),
    accuracy: battleState.accuracy || (isVictory ? 94 : 65),
    questionsSolved: battleState.questionsSolved || (isVictory ? '10 / 10' : '6 / 10'),
    timeTaken: battleState.timeTaken || (isVictory ? '03:45' : '05:12'),
    comboScore: battleState.combo || (isVictory ? 'x8 Streak' : 'x2 Streak'),
    rankEarned: battleState.rank || 'Radiant #14',
    opponent: battleState.opponent || 'Claude 3.7 AI',
  };

  const rewardCards = isVictory
    ? [
        {
          id: 1,
          title: 'Radiant Loot Chest',
          rarity: 'LEGENDARY',
          desc: 'Contains Rare Avatar Frames & 500 Gold Coins',
          icon: Sparkles,
          borderColor: 'border-amber-400',
          glow: 'shadow-[0_0_20px_rgba(251,191,36,0.3)]',
          badgeVariant: 'amber',
        },
        {
          id: 2,
          title: 'Cyber Architect Title',
          rarity: 'EPIC',
          desc: 'Unlocks title for player profile card',
          icon: Award,
          borderColor: 'border-brand-purple',
          glow: 'shadow-[0_0_20px_rgba(139,92,246,0.3)]',
          badgeVariant: 'purple',
        },
        {
          id: 3,
          title: 'Season 01 Rating XP',
          rarity: 'RARE',
          desc: '+150 ELO Boost to Global Ranking',
          icon: Trophy,
          borderColor: 'border-brand-cyan',
          glow: 'shadow-[0_0_20px_rgba(0,240,255,0.3)]',
          badgeVariant: 'cyan',
        },
      ]
    : [
        {
          id: 1,
          title: 'Consolation EXP',
          rarity: 'COMMON',
          desc: '+75 XP awarded for arena participation',
          icon: Zap,
          borderColor: 'border-slate-700',
          glow: '',
          badgeVariant: 'slate',
        },
      ];

  const handleShare = () => {
    navigator.clipboard.writeText(
      `I scored ${stats.accuracy}% accuracy in Code Arena battle vs ${stats.opponent}! Play now at https://codearena.gg`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4 relative">
      {/* Victory Confetti */}
      {isVictory && <Confetti durationMs={4500} />}

      {/* State Toggle Simulator Bar (for testing victory / defeat states) */}
      <div className="flex justify-end items-center gap-2">
        <span className="text-xs font-mono text-txt-muted">Result Preview:</span>
        <button
          onClick={() => setIsVictory(true)}
          className={`px-3 py-1 rounded-xl text-xs font-bold font-mono transition-all ${
            isVictory
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
              : 'glass-panel text-txt-muted hover:text-txt-primary'
          }`}
        >
          Victory Mode
        </button>
        <button
          onClick={() => setIsVictory(false)}
          className={`px-3 py-1 rounded-xl text-xs font-bold font-mono transition-all ${
            !isVictory
              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-sm'
              : 'glass-panel text-txt-muted hover:text-txt-primary'
          }`}
        >
          Defeat Mode
        </button>
      </div>

      {/* ---------------------------------------------------- */}
      {/* MAIN BANNER HERO                                     */}
      {/* ---------------------------------------------------- */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`relative rounded-3xl overflow-hidden glass-panel border p-8 text-center space-y-4 shadow-2xl ${
          isVictory
            ? 'border-brand-cyan/50 shadow-[0_0_60px_rgba(0,240,255,0.25)]'
            : 'border-rose-500/40 shadow-[0_0_60px_rgba(244,63,94,0.2)]'
        }`}
      >
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
            isVictory ? 'bg-brand-cyan/20' : 'bg-rose-500/15'
          }`}
        />

        <div className="relative z-10 flex flex-col items-center gap-3">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className={`w-20 h-20 rounded-3xl flex items-center justify-center border shadow-xl ${
              isVictory
                ? 'bg-gradient-to-tr from-brand-cyan/30 to-emerald-500/30 border-brand-cyan text-brand-cyan shadow-[0_0_30px_rgba(0,240,255,0.5)]'
                : 'bg-gradient-to-tr from-rose-600/30 to-amber-500/20 border-rose-500 text-rose-400 shadow-[0_0_30px_rgba(244,63,94,0.4)]'
            }`}
          >
            {isVictory ? <Trophy className="w-10 h-10 animate-bounce" /> : <ShieldAlert className="w-10 h-10" />}
          </motion.div>

          <Badge variant={isVictory ? 'cyan' : 'rose'} size="lg">
            {isVictory ? 'MATCH VICTORY' : 'MATCH DEFEAT'}
          </Badge>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {isVictory ? (
              <span>
                VICTORY <span className="gradient-text-cyan">ACHIEVED!</span>
              </span>
            ) : (
              <span className="text-rose-400">DEFEATED IN DUEL</span>
            )}
          </h1>

          <p className="text-xs sm:text-sm text-txt-secondary max-w-md leading-relaxed font-mono">
            {isVictory
              ? `Outstanding performance! You defeated ${stats.opponent} with exceptional coding accuracy.`
              : `Tough match against ${stats.opponent}. Review your solution and jump back into the arena!`}
          </p>
        </div>
      </motion.div>

      {/* ---------------------------------------------------- */}
      {/* 8 METRIC PERFORMANCE STATS CARDS GRID                */}
      {/* ---------------------------------------------------- */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-4 rounded-2xl border border-brand-purple/40 text-center space-y-1.5 hover:border-brand-purple transition-all"
        >
          <div className="flex justify-center text-brand-purple">
            <Zap className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-txt-muted uppercase font-mono block">XP Earned</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-brand-purple">+{stats.xp} XP</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-panel p-4 rounded-2xl border border-amber-500/40 text-center space-y-1.5 hover:border-amber-400 transition-all"
        >
          <div className="flex justify-center text-amber-400">
            <Coins className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-txt-muted uppercase font-mono block">Coins Earned</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-amber-400">+{stats.coins} Gold</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-4 rounded-2xl border border-brand-cyan/40 text-center space-y-1.5 hover:border-brand-cyan transition-all"
        >
          <div className="flex justify-center text-brand-cyan">
            <Target className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-txt-muted uppercase font-mono block">Accuracy</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-brand-cyan">{stats.accuracy}%</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-panel p-4 rounded-2xl border border-emerald-500/40 text-center space-y-1.5 hover:border-emerald-400 transition-all"
        >
          <div className="flex justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-txt-muted uppercase font-mono block">Questions Solved</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-400">{stats.questionsSolved}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-4 rounded-2xl border border-white/10 text-center space-y-1.5 hover:border-white/20 transition-all"
        >
          <div className="flex justify-center text-txt-muted">
            <Clock className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-txt-muted uppercase font-mono block">Time Taken</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-txt-primary">{stats.timeTaken}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-panel p-4 rounded-2xl border border-orange-500/40 text-center space-y-1.5 hover:border-orange-400 transition-all"
        >
          <div className="flex justify-center text-orange-400">
            <Flame className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-txt-muted uppercase font-mono block">Combo Score</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-orange-400">{stats.comboScore}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-4 rounded-2xl border border-purple-500/40 text-center space-y-1.5 hover:border-purple-400 transition-all col-span-2 sm:col-span-2"
        >
          <div className="flex justify-center text-purple-400">
            <Trophy className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-txt-muted uppercase font-mono block">Rank & Rating</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-purple-400">{stats.rankEarned}</span>
        </motion.div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* REWARD CARDS SECTION                                 */}
      {/* ---------------------------------------------------- */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-txt-primary font-mono">
            Battle Rewards Unlocked
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {rewardCards.map((reward, idx) => {
            const Icon = reward.icon;
            return (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className={`glass-panel p-5 rounded-3xl border text-center space-y-3 relative overflow-hidden ${reward.borderColor} ${reward.glow}`}
              >
                <Badge variant={reward.badgeVariant} size="sm" className="mx-auto">
                  {reward.rarity}
                </Badge>

                <div className="w-12 h-12 rounded-2xl mx-auto bg-surface-hover flex items-center justify-center border border-white/10">
                  <Icon className="w-6 h-6 text-txt-primary" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-txt-primary">{reward.title}</h4>
                  <p className="text-xs text-txt-secondary mt-1 leading-relaxed">{reward.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* ACTION BUTTONS (PLAY AGAIN / RETURN DASHBOARD)       */}
      {/* ---------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        <Button
          variant="outline"
          size="lg"
          icon={copied ? Check : Share2}
          onClick={handleShare}
          className="w-full sm:w-auto"
        >
          {copied ? 'Result Copied!' : 'Share Result'}
        </Button>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <Link to="/dashboard" className="w-full sm:w-auto">
            <Button variant="secondary" size="lg" icon={LayoutDashboard} fullWidth>
              Return to Dashboard
            </Button>
          </Link>

          <Link to="/arena" className="w-full sm:w-auto">
            <Button variant="cyan" size="lg" icon={RotateCcw} fullWidth>
              Play Again
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
