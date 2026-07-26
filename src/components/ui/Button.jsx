import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export function Button({
  children,
  variant = 'cyan',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  fullWidth = false,
  icon: Icon,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles = 'relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 cursor-pointer overflow-hidden select-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base';

  const variants = {
    cyan: 'bg-gradient-to-r from-brand-cyan to-brand-purple text-slate-950 font-bold shadow-[0_0_20px_rgba(0,240,255,0.35)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:brightness-110 border border-brand-cyan/50',
    purple: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.7)] hover:brightness-110 border border-purple-400/30',
    secondary: 'bg-surface-hover/80 text-txt-primary border border-slate-700/50 hover:border-brand-cyan/50 hover:bg-surface-hover shadow-md',
    outline: 'border border-brand-cyan/60 text-brand-cyan bg-brand-cyan/5 hover:bg-brand-cyan/15 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]',
    danger: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold shadow-[0_0_20px_rgba(244,63,94,0.4)] hover:shadow-[0_0_30px_rgba(244,63,94,0.7)] hover:brightness-110',
    ghost: 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover/50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5',
  };

  return (
    <motion.button
      whileHover={{ y: isDisabled || isLoading ? 0 : -1.5 }}
      whileTap={{ y: 0 }}
      type={type}
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={`
        ${baseStyles}
        ${variants[variant] || variants.cyan}
        ${sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      <span>{children}</span>
    </motion.button>
  );
}
