import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input, Badge } from '../ui';

export function RegisterForm() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  // Live Password Strength Calculation
  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: 'bg-transparent' };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 2) return { score, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-400' };
    if (score <= 3) return { score, label: 'Medium', color: 'bg-amber-400', text: 'text-amber-400' };
    if (score <= 4) return { score, label: 'Strong', color: 'bg-emerald-400', text: 'text-emerald-400' };
    return { score, label: 'Radiant', color: 'bg-gradient-to-r from-brand-cyan to-brand-purple', text: 'text-brand-cyan' };
  };

  const strength = calculatePasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setAlert(null);

    if (!username || username.length < 3) {
      setAlert({ type: 'error', message: 'Username must be at least 3 characters long.' });
      return;
    }
    if (!email || !email.includes('@')) {
      setAlert({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (!password || password.length < 6) {
      setAlert({ type: 'error', message: 'Password must be at least 6 characters long.' });
      return;
    }
    if (password !== confirmPassword) {
      setAlert({ type: 'error', message: 'Passwords do not match.' });
      return;
    }
    if (!acceptTerms) {
      setAlert({ type: 'error', message: 'You must accept the Terms & Conditions.' });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const currentUser = {
        name: username,
        username: username,
        title: 'Novice Code Architect',
        rank: 'radiant',
        level: 1,
        currentXP: 150,
        maxXP: 1000,
        coins: 500,
        battlePoints: 100,
        streak: 1,
        globalRank: 150,
      };
      localStorage.setItem('code_arena_user', JSON.stringify(currentUser));
      setAlert({ type: 'success', message: `Account created for ${username}! Welcome to Code Arena.` });
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    }, 1200);
  };

  const handleGoogleRegister = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setAlert({ type: 'success', message: 'Google Registration successful!' });
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Titles */}
      <div className="space-y-1 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-txt-primary">
          Create <span className="gradient-text-cyan">Account</span>
        </h1>
        <p className="text-xs sm:text-sm text-txt-secondary">
          Start your coding adventure & compete globally.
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
      <form onSubmit={handleSubmit} className="space-y-3.5">
        
        {/* Gamer Username */}
        <Input
          label="Username"
          placeholder="NeoCoder_X"
          icon={User}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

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
        <div className="space-y-1.5">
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

          {/* Password Strength Indicator */}
          {password && (
            <div className="space-y-1 pt-1">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-txt-muted uppercase">Password Strength</span>
                <span className={`font-bold ${strength.text}`}>{strength.label}</span>
              </div>
              <div className="w-full h-1.5 bg-surface-hover rounded-full overflow-hidden flex gap-1 p-0.5">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-full flex-1 rounded-full transition-all duration-300 ${
                      lvl <= strength.score ? strength.color : 'bg-slate-700/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <Input
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••••••"
          icon={Lock}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {/* Terms & Conditions Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2 cursor-pointer text-xs text-txt-secondary hover:text-txt-primary transition-colors">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-slate-700 bg-surface-hover/80 text-brand-cyan focus:ring-brand-cyan/40 focus:ring-offset-0 cursor-pointer"
            />
            <span>
              I accept the{' '}
              <a href="#terms" onClick={(e) => e.preventDefault()} className="text-brand-cyan underline">
                Terms of Service
              </a>{' '}
              and Privacy Policy.
            </span>
          </label>
        </div>

        {/* Create Account Primary Button */}
        <Button
          type="submit"
          variant="cyan"
          fullWidth
          size="lg"
          isLoading={isLoading}
          icon={UserPlus}
          className="mt-2"
        >
          Create Account
        </Button>
      </form>

      {/* Divider */}
      <div className="relative flex items-center justify-center my-5">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10" />
        </div>
        <span className="relative px-4 text-[10px] font-mono font-bold uppercase tracking-widest text-txt-muted bg-bg-base">
          OR
        </span>
      </div>

      {/* Social Google Registration Button */}
      <Button
        type="button"
        variant="secondary"
        fullWidth
        onClick={handleGoogleRegister}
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

      {/* Switch to Login Page Link */}
      <div className="text-center text-xs text-txt-secondary pt-4 border-t border-white/5">
        Already have an account?{' '}
        <Link to="/login" className="font-bold text-brand-cyan hover:underline transition-all">
          Login
        </Link>
      </div>

    </div>
  );
}
