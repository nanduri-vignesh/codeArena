import React from 'react';
import { SearchX, Trophy, Swords, BellOff, Sparkles } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  type = 'noSearchResults',
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) {
  const defaults = {
    noSearchResults: {
      icon: SearchX,
      title: 'No Matching Results Found',
      description: 'Try refining your search terms or checking for spelling errors.',
      actionLabel: 'Clear Search',
    },
    noHistory: {
      icon: Swords,
      title: 'No Battle History Recorded',
      description: 'You have not participated in any 1v1 AI coding battles yet.',
      actionLabel: 'Start Battle Now',
    },
    noAchievements: {
      icon: Trophy,
      title: 'No Trophies Unlocked Yet',
      description: 'Complete daily missions and defeat AI opponents to claim your first badge.',
      actionLabel: 'View Missions',
    },
    noNotifications: {
      icon: BellOff,
      title: 'No Active Notifications',
      description: 'You are all caught up! Check back later for battle alerts & daily updates.',
      actionLabel: 'Refresh Feed',
    },
  };

  const current = defaults[type] || defaults.noSearchResults;
  const Icon = current.icon;

  return (
    <div className={`glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 text-center flex flex-col items-center justify-center gap-4 ${className}`}>
      <div className="p-4 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan shadow-[0_0_20px_rgba(0,240,255,0.2)]">
        <Icon className="w-8 h-8" />
      </div>

      <div className="max-w-md space-y-1.5">
        <h3 className="text-base sm:text-lg font-bold text-txt-primary">{title || current.title}</h3>
        <p className="text-xs text-txt-secondary leading-relaxed">{description || current.description}</p>
      </div>

      {(onAction || current.actionLabel) && (
        <Button variant="cyan" size="sm" onClick={onAction} className="mt-2">
          {actionLabel || current.actionLabel}
        </Button>
      )}
    </div>
  );
}
