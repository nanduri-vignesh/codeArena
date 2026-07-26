import React from 'react';

export function Avatar({
  src,
  alt = 'Avatar',
  name = '',
  size = 'md',
  rank = 'radiant',
  status = 'online',
  showStatus = true,
  className = '',
}) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-20 h-20 text-xl',
  };

  const rankBorders = {
    radiant: 'border-2 border-brand-cyan shadow-[0_0_12px_rgba(0,240,255,0.6)]',
    grandmaster: 'border-2 border-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.6)]',
    diamond: 'border-2 border-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]',
    gold: 'border-2 border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]',
    silver: 'border-2 border-slate-300 shadow-[0_0_8px_rgba(203,213,225,0.4)]',
    none: 'border border-slate-700/60',
  };

  const statusColors = {
    online: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]',
    in_battle: 'bg-brand-cyan animate-pulse shadow-[0_0_10px_rgba(0,240,255,0.9)]',
    idle: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
    offline: 'bg-slate-500',
  };

  const statusSizes = {
    sm: 'w-2.5 h-2.5 bottom-0 right-0',
    md: 'w-3 h-3 bottom-0 right-0',
    lg: 'w-3.5 h-3.5 bottom-0.5 right-0.5',
    xl: 'w-4.5 h-4.5 bottom-1 right-1',
  };

  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'CA';

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        className={`
          relative rounded-full overflow-hidden flex items-center justify-center font-bold bg-surface-hover text-txt-primary select-none
          ${sizeClasses[size] || sizeClasses.md}
          ${rankBorders[rank] || rankBorders.none}
        `}
      >
        {src ? (
          <img src={src} alt={alt || name} className="w-full h-full object-cover" />
        ) : (
          <span className="gradient-text-cyan">{initials}</span>
        )}
      </div>

      {showStatus && status && (
        <span
          className={`
            absolute rounded-full ring-2 ring-slate-950
            ${statusSizes[size] || statusSizes.md}
            ${statusColors[status] || statusColors.online}
          `}
          title={`Status: ${status.replace('_', ' ')}`}
        />
      )}
    </div>
  );
}
