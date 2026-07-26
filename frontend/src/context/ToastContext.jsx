import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}

      {/* Floating Toast Notification Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            const isSuccess = toast.type === 'success';
            const isError = toast.type === 'error';
            const isWarning = toast.type === 'warning';

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`
                  pointer-events-auto p-4 rounded-2xl border glass-panel shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-start gap-3 justify-between
                  ${
                    isSuccess
                      ? 'border-emerald-500/50 bg-slate-950/90 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                      : isError
                      ? 'border-rose-500/50 bg-slate-950/90 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                      : isWarning
                      ? 'border-amber-500/50 bg-slate-950/90 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                      : 'border-brand-cyan/50 bg-slate-950/90 text-brand-cyan shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                  }
                `}
              >
                <div className="flex items-start gap-2.5">
                  {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
                  {isError && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />}
                  {isWarning && <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />}
                  {!isSuccess && !isError && !isWarning && <Info className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />}

                  <p className="text-xs font-semibold leading-relaxed text-txt-primary">{toast.message}</p>
                </div>

                <button
                  onClick={() => removeToast(toast.id)}
                  className="p-1 rounded-lg text-txt-muted hover:text-txt-primary transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
