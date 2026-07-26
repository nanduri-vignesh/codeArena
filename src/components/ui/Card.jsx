import React from 'react';
import { motion } from 'framer-motion';

export function Card({
  children,
  title,
  subtitle,
  badge,
  icon: Icon,
  action,
  hoverable = false,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        glass-panel rounded-2xl p-5 overflow-hidden relative
        ${hoverable ? 'glass-panel-hover hover:-translate-y-1 cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {(title || subtitle || Icon || action || badge) && (
        <div className={`flex items-center justify-between pb-4 mb-4 border-b border-white/5 ${headerClassName}`}>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="p-2.5 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                <Icon className="w-5 h-5" />
              </div>
            )}
            <div>
              {title && <h3 className="text-base font-bold text-txt-primary tracking-wide">{title}</h3>}
              {subtitle && <p className="text-xs text-txt-secondary mt-0.5">{subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {badge}
            {action}
          </div>
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </motion.div>
  );
}
