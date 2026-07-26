import React from 'react';
import { motion } from 'framer-motion';

export function LoadingSpinner({ size = 'md', label = 'Loading Arena...', className = '' }) {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  return (
    <div className={`flex flex-col items-center justify-center p-6 gap-3 ${className}`}>
      <div className="relative flex items-center justify-center">
        <div className={`absolute rounded-full animate-ping bg-brand-cyan/20 ${sizes[size] || sizes.md}`} />
        <div
          className={`
            rounded-full border-solid border-transparent border-t-brand-cyan border-r-brand-purple animate-spin
            shadow-[0_0_15px_rgba(0,240,255,0.5)]
            ${sizes[size] || sizes.md}
          `}
        />
      </div>
      {label && <p className="text-xs font-mono text-txt-secondary tracking-widest uppercase animate-pulse">{label}</p>}
    </div>
  );
}

export function Skeleton({ className = '', width, height }) {
  return (
    <div
      style={{ width, height }}
      className={`bg-surface-hover/80 rounded-xl animate-pulse border border-white/5 ${className}`}
    />
  );
}

export function ProgressBar({ progress = 65, label, className = '' }) {
  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-xs font-mono">
          <span className="text-txt-secondary uppercase tracking-wider">{label}</span>
          <span className="text-brand-cyan font-bold">{progress}%</span>
        </div>
      )}
      <div className="w-full h-2 bg-surface-hover rounded-full overflow-hidden p-0.5 border border-slate-700/50">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full shadow-[0_0_10px_rgba(0,240,255,0.6)]"
        />
      </div>
    </div>
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`glass-panel p-5 rounded-2xl space-y-4 border border-white/10 ${className}`}>
      <div className="flex items-center gap-3">
        <Skeleton width="40px" height="40px" className="rounded-xl" />
        <div className="space-y-2 flex-1">
          <Skeleton width="60%" height="16px" />
          <Skeleton width="40%" height="12px" />
        </div>
      </div>
      <Skeleton width="100%" height="40px" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 p-4 space-y-3">
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
          <div className="flex items-center gap-3">
            <Skeleton width="32px" height="32px" className="rounded-full" />
            <Skeleton width="120px" height="16px" />
          </div>
          <Skeleton width="80px" height="16px" />
          <Skeleton width="60px" height="16px" />
        </div>
      ))}
    </div>
  );
}
