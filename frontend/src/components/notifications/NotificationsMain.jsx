import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Swords,
  Trophy,
  Gift,
  Users,
  Megaphone,
  CheckCheck,
  Trash2,
  Check,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, Badge, Avatar, Input } from '../ui';
import { useToast } from '../../context/ToastContext';

const initialNotifications = [
  {
    id: 'n1',
    type: 'battle',
    title: 'Match Challenge Received',
    message: 'Claude 3.7 AI challenged you to a 1v1 Quick Duel in C++.',
    time: '5 minutes ago',
    unread: true,
    action: 'accept_battle',
  },
  {
    id: 'n2',
    type: 'achievement',
    title: 'Achievement Unlocked: AI Slayer!',
    message: 'You earned 1,000 XP & 500 Gold Coins for defeating a Radiant AI bot.',
    time: '1 hour ago',
    unread: true,
    action: 'view_achievement',
  },
  {
    id: 'n3',
    type: 'reward',
    title: 'Daily Streak Reward Ready',
    message: 'Your Day 7 Login Bonus (+500 XP & 300 Gold) is ready to claim.',
    time: '3 hours ago',
    unread: true,
    action: 'claim_reward',
  },
  {
    id: 'n4',
    type: 'friend',
    title: 'Friend Request Accepted',
    message: 'AlphaCoder_99 accepted your friend invitation. You can now challenge them.',
    time: 'Yesterday',
    unread: false,
    action: 'view_profile',
  },
  {
    id: 'n5',
    type: 'system',
    title: 'Season 01 Radiant Tournament',
    message: 'Registrations are open for the Season 01 Global Championship. Prize pool: 50,000 Gold.',
    time: '2 days ago',
    unread: false,
    action: null,
  },
  {
    id: 'n6',
    type: 'battle',
    title: 'Match Victory Result',
    message: 'You won your last duel vs GPT-4o Bot (+250 XP, 94% Accuracy).',
    time: '3 days ago',
    unread: false,
    action: 'view_result',
  },
];

export function NotificationsMain() {
  const { addToast } = useToast();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState('All'); // 'All' | 'Unread' | 'Battles' | 'Achievements' | 'Rewards' | 'System'

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    addToast('All notifications marked as read', 'info');
  };

  const handleClearAll = () => {
    setNotifications([]);
    addToast('Cleared all notifications', 'info');
  };

  const handleToggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n))
    );
  };

  const handleDelete = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Filtering notifications logic
  const filteredNotifications = notifications.filter((item) => {
    if (activeTab === 'Unread') return item.unread;
    if (activeTab === 'Battles') return item.type === 'battle';
    if (activeTab === 'Achievements') return item.type === 'achievement';
    if (activeTab === 'Rewards') return item.type === 'reward';
    if (activeTab === 'System') return item.type === 'system';
    return true;
  });

  const unreadCount = notifications.filter((n) => n.unread).length;

  const getIconForType = (type) => {
    switch (type) {
      case 'battle':
        return { icon: Swords, color: 'text-brand-cyan bg-brand-cyan/20 border-brand-cyan/40' };
      case 'achievement':
        return { icon: Trophy, color: 'text-amber-400 bg-amber-500/20 border-amber-400/40' };
      case 'reward':
        return { icon: Gift, color: 'text-purple-400 bg-purple-500/20 border-purple-500/40' };
      case 'friend':
        return { icon: Users, color: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/40' };
      default:
        return { icon: Megaphone, color: 'text-brand-pink bg-brand-pink/20 border-brand-pink/40' };
    }
  };

  return (
    <div className="space-y-8">
      {/* ---------------------------------------------------- */}
      {/* HEADER BANNER & UNREAD SUMMARY                       */}
      {/* ---------------------------------------------------- */}
      <section className="relative rounded-3xl overflow-hidden glass-panel border border-brand-cyan/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <Badge variant="cyan" pulse icon={Bell}>
                LIVE FEED
              </Badge>
              {unreadCount > 0 && <Badge variant="rose">{unreadCount} UNREAD</Badge>}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Activity <span className="gradient-text-cyan">Notifications</span> 🔔
            </h1>

            <p className="text-xs sm:text-sm text-txt-secondary leading-relaxed">
              Stay updated with battle invitations, trophy unlocks, daily reward alerts, and system announcements.
            </p>
          </div>

          {/* Action Operations */}
          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="outline"
              size="sm"
              icon={CheckCheck}
              onClick={handleMarkAllRead}
              isDisabled={unreadCount === 0}
            >
              Mark All Read
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={Trash2}
              onClick={handleClearAll}
              isDisabled={notifications.length === 0}
            >
              Clear All
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FILTER TABS BAR                                      */}
      {/* ---------------------------------------------------- */}
      <div className="glass-panel p-3 rounded-3xl border border-white/10 flex items-center justify-between gap-4 overflow-x-auto">
        <div className="flex items-center gap-1.5">
          {['All', 'Unread', 'Battles', 'Achievements', 'Rewards', 'System'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap
                ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 text-brand-cyan border border-brand-cyan/40 shadow-sm'
                    : 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover/60'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* NOTIFICATIONS LIST FEED                              */}
      {/* ---------------------------------------------------- */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredNotifications.length === 0 ? (
            <div className="glass-panel p-12 rounded-3xl text-center border border-white/10 space-y-3">
              <Bell className="w-10 h-10 text-txt-muted mx-auto" />
              <h3 className="text-base font-bold text-txt-primary">No Notifications Found</h3>
              <p className="text-xs text-txt-secondary">You are all caught up for this filter tab.</p>
            </div>
          ) : (
            filteredNotifications.map((notif, idx) => {
              const { icon: TypeIcon, color } = getIconForType(notif.type);

              return (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: idx * 0.04 }}
                  className={`
                    glass-panel p-4 sm:p-5 rounded-3xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4
                    ${
                      notif.unread
                        ? 'border-brand-cyan/40 bg-surface-hover/70 shadow-[0_0_20px_rgba(0,240,255,0.1)]'
                        : 'border-white/5 opacity-80 hover:opacity-100'
                    }
                  `}
                >
                  {/* Left Section: Icon & Text */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`p-3 rounded-2xl border shrink-0 ${color}`}>
                      <TypeIcon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-txt-primary">{notif.title}</h4>
                        {notif.unread && (
                          <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                        )}
                      </div>
                      <p className="text-xs text-txt-secondary leading-relaxed">{notif.message}</p>
                      <span className="text-[10px] font-mono text-txt-muted block pt-0.5">{notif.time}</span>
                    </div>
                  </div>

                  {/* Right Section: Action Buttons */}
                  <div className="flex items-center gap-2.5 self-end sm:self-center">
                    {notif.action === 'accept_battle' && (
                      <Link to="/arena">
                        <Button variant="cyan" size="sm" icon={Swords}>
                          Accept Duel
                        </Button>
                      </Link>
                    )}

                    {notif.action === 'view_achievement' && (
                      <Link to="/achievements">
                        <Button variant="purple" size="sm" icon={Trophy}>
                          View Badge
                        </Button>
                      </Link>
                    )}

                    {notif.action === 'claim_reward' && (
                      <Link to="/daily-challenges">
                        <Button variant="amber" size="sm" icon={Gift}>
                          Claim
                        </Button>
                      </Link>
                    )}

                    {notif.action === 'view_result' && (
                      <Link to="/battle-result">
                        <Button variant="outline" size="sm" icon={ArrowRight}>
                          Results
                        </Button>
                      </Link>
                    )}

                    {/* Toggle read status */}
                    <button
                      onClick={() => handleToggleRead(notif.id)}
                      className="p-2 rounded-xl glass-panel text-txt-muted hover:text-brand-cyan transition-colors"
                      title={notif.unread ? 'Mark as Read' : 'Mark as Unread'}
                    >
                      <Check className="w-4 h-4" />
                    </button>

                    {/* Delete item */}
                    <button
                      onClick={() => handleDelete(notif.id)}
                      className="p-2 rounded-xl glass-panel text-txt-muted hover:text-rose-400 transition-colors"
                      title="Delete Notification"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
