import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input } from '../ui';

export function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null); // { type: 'error' | 'success', message: string }

  const handleSubmit = (e) => {
    e.preventDefault();
    setAlert(null);

    // Simulated Frontend Validation
    if (!email || !email.includes('@')) {
      setAlert({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (!password || password.length < 6) {
      setAlert({ type: 'error', message: 'Password must be at least 6 characters long.' });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const derivedName = email ? email.split('@')[0] : 'Vignesh';
      const currentUser = {
        name: derivedName,
        username: derivedName + '_Dev',
        title: 'Radiant Code Architect',
        rank: 'radiant',
        level: 42,
        currentXP: 8450,
        maxXP: 10000,
        coins: 12450,
        battlePoints: 3820,
        streak: 7,
        globalRank: 14,
      };
      localStorage.setItem('code_arena_user', JSON.stringify(currentUser));
      setAlert({ type: 'success', message: `Welcome back, ${currentUser.username}! Redirecting...` });
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setAlert({ type: 'success', message: 'Google authentication successful!' });
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    }, 1000);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setAlert({ type: 'success', message: 'Password reset link sent to your registered email address.' });
  };

  return (
    <div className="space-y-6">
      
      {/* Header Titles */}
      <div className="space-y-1 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-txt-primary">
          Welcome <span className="gradient-text-cyan">Back</span>
        </h1>
        <p className="text-xs sm:text-sm text-txt-secondary">
          Continue your coding journey and battle AI opponents.
        </p>
      </div>

      {/* Alert Banner Placeholder */}
      <AnimatePresence>
        {alert && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className={`p-3.5 rounded-xl border flex items-center gap-3 text-xs font-medium ${
              alert.type === 'error'
                ? 'bg-rose-500/10 border-rose-500/40 text-rose-400'
                : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
            }`}
          >
            {alert.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{alert.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Email Address */}
        <Input
          label="Email Address"
          type="email"
          placeholder="name@domain.com"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password Field with Eye Toggle */}
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••••••"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 text-txt-muted hover:text-brand-cyan transition-colors"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
        />

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-txt-secondary hover:text-txt-primary transition-colors">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 bg-surface-hover/80 text-brand-cyan focus:ring-brand-cyan/40 focus:ring-offset-0 cursor-pointer"
            />
            <span>Remember me</span>
          </label>

          <a
            href="#forgot-password"
            onClick={handleForgotPassword}
            className="font-semibold text-brand-cyan hover:underline transition-all"
          >
            Forgot Password?
          </a>
        </div>

        {/* Primary Login Button */}
        <Button
          type="submit"
          variant="cyan"
          fullWidth
          size="lg"
          isLoading={isLoading}
          icon={LogIn}
          className="mt-2"
        >
          Login
        </Button>
      </form>

      {/* Divider */}
      <div className="relative flex items-center justify-center my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10" />
        </div>
        <span className="relative px-4 text-[10px] font-mono font-bold uppercase tracking-widest text-txt-muted bg-bg-base">
          OR
        </span>
      </div>

      {/* Social Login Button */}
      <Button
        type="button"
        variant="secondary"
        fullWidth
        onClick={handleGoogleLogin}
        isDisabled={isLoading}
        className="flex items-center justify-center gap-2"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        <span>Continue with Google</span>
      </Button>

      {/* Switch to Register Page Link */}
      <div className="text-center text-xs text-txt-secondary pt-4 border-t border-white/5">
        Don't have an account?{' '}
        <Link to="/register" className="font-bold text-brand-cyan hover:underline transition-all">
          Create Account
        </Link>
      </div>

    </div>
  );
}
