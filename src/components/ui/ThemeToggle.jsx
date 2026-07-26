import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className={`relative flex items-center justify-center p-2 rounded-xl glass-panel glass-panel-hover text-txt-primary hover:text-brand-cyan transition-colors group cursor-pointer ${className}`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180, scale: isDark ? 1 : 0.8 }}
        transition={{ duration: 0.3, ease: 'backOut' }}
      >
        {isDark ? (
          <Moon className="w-5 h-5 text-brand-cyan group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] transition-all" />
        ) : (
          <Sun className="w-5 h-5 text-amber-500 group-hover:drop-shadow-[0_0_8px_rgba(245,158,11,0.8)] transition-all" />
        )}
      </motion.div>
    </button>
  );
}
