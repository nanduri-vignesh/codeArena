import React from 'react';

export function Badge({
  children,
  variant = 'cyan',
  size = 'md',
  icon: Icon,
  pulse = false,
  className = '',
}) {
  const variants = {
    cyan: 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30 shadow-[0_0_10px_rgba(0,240,255,0.2)]',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.2)]',
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]',
    rose: 'bg-rose-500/15 text-rose-400 border-rose-500/30 shadow-[0_0_10px_rgba(244,63,94,0.2)]',
    slate: 'bg-slate-700/30 text-slate-300 border-slate-700/50',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px] gap-1',
    md: 'px-2.5 py-1 text-xs gap-1.5',
    lg: 'px-3.5 py-1.5 text-sm gap-2',
  };

  return (
    <span
      className={`
        inline-flex items-center font-bold tracking-wide uppercase rounded-full border border-solid select-none
        ${variants[variant] || variants.cyan}
        ${sizes[size] || sizes.md}
        ${className}
      `}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
