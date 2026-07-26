import React from 'react';
import { motion } from 'framer-motion';
import { Swords, ArrowLeft, Shield, Sparkles, Terminal, Code2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThemeToggle, Badge } from '../ui';

export function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-bg-base text-txt-primary flex flex-col lg:flex-row relative overflow-hidden cyber-grid">
      
      {/* ---------------------------------------------------- */}
      {/* LEFT SIDE: IMMERSIVE GAMING ILLUSTRATION & ARTWORK    */}
      {/* ---------------------------------------------------- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-hover/30 p-12 flex-col justify-between overflow-hidden border-r border-white/10">
        
        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-cyan/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-brand-purple/20 rounded-full blur-[140px] pointer-events-none" />

        {/* Floating Glowing Particle Dots */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -25, 0],
              x: [0, 10, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: `${15 + i * 10}%`,
              left: `${10 + i * 11}%`,
            }}
            className="absolute w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_12px_#00F0FF] pointer-events-none"
          />
        ))}

        {/* Top Header Logo */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all">
              <Swords className="w-6 h-6 text-brand-cyan group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-wider text-txt-primary">CODE</span>
                <span className="font-extrabold text-xl tracking-wider gradient-text-cyan">ARENA</span>
              </div>
              <p className="text-[10px] tracking-widest uppercase font-mono text-txt-muted -mt-1">AI Coding Battle</p>
            </div>
          </Link>
        </div>

        {/* Center Graphic Showcase with Floating Code Blocks */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden glass-panel border border-brand-cyan/30 shadow-[0_0_60px_rgba(0,240,255,0.2)] group"
          >
            <img
              src="/auth-arena.png"
              alt="Cyber Auth Arena Artwork"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

            {/* Floating Holographic Code Snippet #1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-6 left-6 p-3 rounded-xl glass-panel border border-brand-cyan/40 bg-slate-950/80 backdrop-blur-md shadow-lg"
            >
              <div className="flex items-center gap-2 text-[11px] font-mono text-brand-cyan">
                <Terminal className="w-3.5 h-3.5" />
                <span>const agent = new RadiantAI();</span>
              </div>
            </motion.div>

            {/* Floating Holographic Code Snippet #2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-6 right-6 p-3 rounded-xl glass-panel border border-purple-500/40 bg-slate-950/80 backdrop-blur-md shadow-lg"
            >
              <div className="flex items-center gap-2 text-[11px] font-mono text-purple-300">
                <Code2 className="w-3.5 h-3.5 text-purple-400" />
                <span>match.status = 'VICTORY';</span>
              </div>
            </motion.div>
          </motion.div>

          <div className="mt-8 text-center max-w-sm space-y-2">
            <Badge variant="cyan" pulse icon={Sparkles}>
              COMPETITIVE CODING
            </Badge>
            <h2 className="text-xl font-bold text-txt-primary">Battle Intelligent AI Opponents</h2>
            <p className="text-xs text-txt-secondary leading-relaxed">
              Solve real-time algorithm challenges, out-code advanced AI models, and climb the Radiant global leaderboard.
            </p>
          </div>
        </div>

        {/* Left Footer Quote */}
        <div className="relative z-10 flex items-center justify-between text-xs text-txt-muted font-mono border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Season 01 Active</span>
          </div>
          <span>10,000+ Coders Online</span>
        </div>

      </div>

      {/* ---------------------------------------------------- */}
      {/* RIGHT SIDE: CENTERED AUTHENTICATION CARD & FORM      */}
      {/* ---------------------------------------------------- */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-4 sm:p-8 lg:p-12 relative z-10 my-auto min-h-screen lg:min-h-0">
        
        {/* Mobile Header Bar */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-txt-secondary hover:text-brand-cyan transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          
          <ThemeToggle />
        </div>

        {/* Main Glass Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-md mx-auto"
        >
          {children}
        </motion.div>

        {/* Right Footer Legal Notice */}
        <div className="mt-8 text-center text-xs text-txt-muted">
          <p>© {new Date().getFullYear()} Code Arena. Premium Gaming Authentication UI.</p>
        </div>

      </div>

    </div>
  );
}
