import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Swords,
  Play,
  Zap,
  Shield,
  Trophy,
  Bot,
  Code,
  Flame,
  Star,
  Users,
  Target,
  Globe2,
  Award,
  CheckCircle2,
  ArrowRight,
  GitBranch,
  Share2,
  MessageSquare,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';
import { Button, Card, Modal, Avatar, Badge, ThemeToggle } from '../ui';

export function LandingPage() {
  const [activeModal, setActiveModal] = useState(null); // 'demo' | 'login' | 'register' | 'play'
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Counter states for Stats Section
  const [counts, setCounts] = useState({ players: 0, battles: 0, questions: 0, countries: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simple animated counter effect when mounting / scrolling into view
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        players: Math.floor(progress * 10000),
        battles: Math.floor(progress * 250000),
        questions: Math.floor(progress * 500),
        countries: Math.floor(progress * 50),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts({ players: 10000, battles: 250000, questions: 500, countries: 50 });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  return (
    <div className="min-h-screen bg-bg-base text-txt-primary cyber-grid scroll-smooth">
      
      {/* ---------------------------------------------------- */}
      {/* STICKY NAVBAR                                         */}
      {/* ---------------------------------------------------- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-panel bg-bg-card/90 border-b border-brand-cyan/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all">
              <Swords className="w-5 h-5 text-brand-cyan group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-lg tracking-wider text-txt-primary">CODE</span>
                <span className="font-extrabold text-lg tracking-wider gradient-text-cyan">ARENA</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-txt-secondary">
            <a href="#home" className="hover:text-brand-cyan transition-colors">Home</a>
            <a href="#features" className="hover:text-brand-cyan transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-brand-cyan transition-colors">How It Works</a>
            <a href="#stats" className="hover:text-brand-cyan transition-colors">Stats</a>
            <a href="#testimonials" className="hover:text-brand-cyan transition-colors">Reviews</a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button variant="cyan" size="sm" icon={Zap}>Register</Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl glass-panel text-txt-primary hover:text-brand-cyan"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden glass-panel border-b border-brand-cyan/20 px-6 py-4 space-y-4"
          >
            <nav className="flex flex-col gap-3 font-semibold text-sm">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-cyan">Home</a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-cyan">Features</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-cyan">How It Works</a>
              <a href="#stats" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-cyan">Stats</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-cyan">Reviews</a>
            </nav>
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <Button variant="ghost" fullWidth onClick={() => { setMobileMenuOpen(false); setActiveModal('login'); }}>
                Login
              </Button>
              <Button variant="cyan" fullWidth icon={Zap} onClick={() => { setMobileMenuOpen(false); setActiveModal('register'); }}>
                Register
              </Button>
            </div>
          </motion.div>
        )}
      </header>

      {/* ---------------------------------------------------- */}
      {/* HERO SECTION                                         */}
      {/* ---------------------------------------------------- */}
      <section id="home" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
        
        {/* Floating Ambient Glow Background Particles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-cyan/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-brand-purple/15 rounded-full blur-[120px] pointer-events-none" />

        {/* Floating Glowing Particle Dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: `${20 + i * 12}%`,
              left: `${10 + i * 15}%`,
            }}
            className="absolute w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_12px_#00F0FF] pointer-events-none"
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2">
                <Badge variant="cyan" pulse icon={Sparkles}>
                  SEASON 01 LIVE
                </Badge>
                <Badge variant="purple">AI Battle Engine v3.5</Badge>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]"
              >
                Code Arena <br />
                <span className="gradient-text-cyan">AI Coding Battle</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-base sm:text-lg text-txt-secondary max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Master coding by battling AI opponents in exciting programming challenges. Solve algorithmic puzzles under pressure, earn XP, and climb the Radiant global leaderboard.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <Link to="/register">
                  <Button
                    variant="cyan"
                    size="lg"
                    icon={Swords}
                  >
                    Start Playing
                  </Button>
                </Link>
              </motion.div>

              {/* Trust Badge Indicators */}
              <motion.div variants={fadeInUp} className="pt-6 flex items-center justify-center lg:justify-start gap-6 text-xs text-txt-muted font-mono">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Instant Matchmaking</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                  <span>Real-time Code Execution</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Gaming Illustration Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="lg:col-span-5 relative flex justify-center"
            >
              <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden glass-panel border border-brand-cyan/30 shadow-[0_0_60px_rgba(0,240,255,0.25)] group">
                <img
                  src="/hero-arena.png"
                  alt="Code Arena AI Battle Graphic"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Ambient Overlay Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {/* Floating Card Holographic Badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-white/10 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Avatar size="md" rank="radiant" status="in_battle" name="Claude 3.7 AI" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-txt-primary">AI Battle #8,941</span>
                        <Badge variant="cyan" size="sm">LIVE</Badge>
                      </div>
                      <p className="text-[11px] text-txt-muted font-mono mt-0.5">GPT-4o vs NeoCoder_X</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-400 font-mono">00:42.8s</span>
                    <p className="text-[10px] text-txt-muted font-mono">98% Test Cases</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FEATURES SECTION (6 Cards)                           */}
      {/* ---------------------------------------------------- */}
      <section id="features" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <Badge variant="purple" icon={Zap}>POWERED BY ADVANCED AI</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Built for Modern <span className="gradient-text-cyan">Competitive Coders</span>
            </h2>
            <p className="text-txt-secondary text-sm sm:text-base">
              Experience dynamic AI matches, real-time code execution, and seasonal rankings designed to sharpen your programming skills.
            </p>
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <Card
              hoverable
              title="AI Coding Battles"
              subtitle="Adaptive Difficulty Engine"
              icon={Bot}
              badge={<Badge variant="cyan">CORE</Badge>}
            >
              <p className="text-sm text-txt-secondary leading-relaxed">
                Battle intelligent AI opponents that dynamically adapt their coding speed and strategy based on your skill level.
              </p>
            </Card>

            {/* Card 2 */}
            <Card
              hoverable
              title="Real-Time Challenges"
              subtitle="Live Execution & Benchmarks"
              icon={Zap}
              badge={<Badge variant="purple">LIVE</Badge>}
            >
              <p className="text-sm text-txt-secondary leading-relaxed">
                Solve complex algorithm problems under pressure with sub-millisecond automated test case evaluations.
              </p>
            </Card>

            {/* Card 3 */}
            <Card
              hoverable
              title="XP & Level System"
              subtitle="RPG Ranking Progression"
              icon={Flame}
              badge={<Badge variant="emerald">PROGRESSION</Badge>}
            >
              <p className="text-sm text-txt-secondary leading-relaxed">
                Earn XP for every successful battle, level up your profile, and ascend from Bronze to Radiant tier.
              </p>
            </Card>

            {/* Card 4 */}
            <Card
              hoverable
              title="Leaderboards"
              subtitle="Global & Regional Ladders"
              icon={Trophy}
              badge={<Badge variant="amber">GLOBAL</Badge>}
            >
              <p className="text-sm text-txt-secondary leading-relaxed">
                Compete against thousands of developers worldwide and claim your spot on the top 100 seasonal leaderboard.
              </p>
            </Card>

            {/* Card 5 */}
            <Card
              hoverable
              title="Daily Challenges"
              subtitle="Fresh Missions Every 24h"
              icon={Target}
              badge={<Badge variant="cyan">DAILY</Badge>}
            >
              <p className="text-sm text-txt-secondary leading-relaxed">
                Complete daily coding missions to earn streak multipliers, exclusive badges, and bonus XP boosts.
              </p>
            </Card>

            {/* Card 6 */}
            <Card
              hoverable
              title="Achievements"
              subtitle="Unlock Cosmetics & Titles"
              icon={Award}
              badge={<Badge variant="purple">REWARDS</Badge>}
            >
              <p className="text-sm text-txt-secondary leading-relaxed">
                Collect rare achievement badges, display unique profile titles, and showcase your coding mastery.
              </p>
            </Card>

          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* HOW IT WORKS (4-Step Timeline)                       */}
      {/* ---------------------------------------------------- */}
      <section id="how-it-works" className="py-20 bg-surface-hover/30 relative border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Badge variant="cyan">SIMPLE STEPS</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              How Code Arena <span className="gradient-text-cyan">Works</span>
            </h2>
            <p className="text-txt-secondary text-sm">
              Enter the arena in four easy steps and start your journey to becoming a Radiant coder.
            </p>
          </div>

          {/* 4 Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {/* Step 1 */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 relative group hover:border-brand-cyan/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan flex items-center justify-center font-extrabold font-mono text-lg shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                01
              </div>
              <h3 className="text-lg font-bold text-txt-primary">Register Account</h3>
              <p className="text-xs text-txt-secondary leading-relaxed">
                Create your gamer profile, customize your avatar, and set your favorite programming languages.
              </p>
            </div>

            {/* Step 2 */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 relative group hover:border-brand-purple/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-brand-purple/10 border border-brand-purple/30 text-brand-purple flex items-center justify-center font-extrabold font-mono text-lg shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                02
              </div>
              <h3 className="text-lg font-bold text-txt-primary">Choose Difficulty</h3>
              <p className="text-xs text-txt-secondary leading-relaxed">
                Select your preferred AI opponent model ranging from Easy Training Bots to Grandmaster AI.
              </p>
            </div>

            {/* Step 3 */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 relative group hover:border-emerald-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-extrabold font-mono text-lg shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                03
              </div>
              <h3 className="text-lg font-bold text-txt-primary">Battle AI</h3>
              <p className="text-xs text-txt-secondary leading-relaxed">
                Write algorithms in real-time, optimize runtime complexity, and out-code the AI to pass all test cases.
              </p>
            </div>

            {/* Step 4 */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 relative group hover:border-amber-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-extrabold font-mono text-lg shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                04
              </div>
              <h3 className="text-lg font-bold text-txt-primary">Earn Rewards</h3>
              <p className="text-xs text-txt-secondary leading-relaxed">
                Collect ELO rating points, unlock exclusive badges, and climb the seasonal leaderboards.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* STATISTICS SECTION (Animated Counters)                */}
      {/* ---------------------------------------------------- */}
      <section id="stats" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-brand-cyan/20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              
              {/* Stat 1 */}
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-brand-cyan mb-1">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight">
                  {counts.players.toLocaleString()}+
                </div>
                <p className="text-xs font-semibold text-txt-muted uppercase tracking-wider">Active Players</p>
              </div>

              {/* Stat 2 */}
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-brand-purple mb-1">
                  <Swords className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight">
                  {counts.battles.toLocaleString()}+
                </div>
                <p className="text-xs font-semibold text-txt-muted uppercase tracking-wider">Battles Completed</p>
              </div>

              {/* Stat 3 */}
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-emerald-400 mb-1">
                  <Code className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight">
                  {counts.questions.toLocaleString()}+
                </div>
                <p className="text-xs font-semibold text-txt-muted uppercase tracking-wider">Coding Questions</p>
              </div>

              {/* Stat 4 */}
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-amber-400 mb-1">
                  <Globe2 className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight">
                  {counts.countries.toLocaleString()}+
                </div>
                <p className="text-xs font-semibold text-txt-muted uppercase tracking-wider">Countries Represented</p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* TESTIMONIAL SECTION (3 Cards)                        */}
      {/* ---------------------------------------------------- */}
      <section id="testimonials" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Badge variant="purple">COMMUNITY REVIEWS</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Loved by <span className="gradient-text-cyan">Competitive Coders</span>
            </h2>
            <p className="text-txt-secondary text-sm">
              See what top software engineers and esports programmers are saying about Code Arena.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Review 1 */}
            <Card className="flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-txt-secondary italic leading-relaxed">
                  "Battling Claude 3.7 in real-time feel like playing an esport match. My algorithmic problem solving speed doubled in just two weeks!"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/5">
                <Avatar size="md" rank="radiant" status="online" name="Alex Chen" />
                <div>
                  <h4 className="text-sm font-bold text-txt-primary">Alex Chen</h4>
                  <div className="flex items-center gap-2">
                    <Badge variant="cyan" size="sm">Radiant #14</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Review 2 */}
            <Card className="flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-txt-secondary italic leading-relaxed">
                  "The glassmorphism gaming UI and live test case evaluations under pressure make LeetCode feel obsolete. Phenomenal platform!"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/5">
                <Avatar size="md" rank="grandmaster" status="online" name="Sophia Rodriguez" />
                <div>
                  <h4 className="text-sm font-bold text-txt-primary">Sophia Rodriguez</h4>
                  <div className="flex items-center gap-2">
                    <Badge variant="purple" size="sm">Grandmaster</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Review 3 */}
            <Card className="flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-txt-secondary italic leading-relaxed">
                  "Daily challenges with streak multipliers got our entire dev team competing during lunch breaks. Best coding site ever built."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/5">
                <Avatar size="md" rank="diamond" status="in_battle" name="Marcus Vance" />
                <div>
                  <h4 className="text-sm font-bold text-txt-primary">Marcus Vance</h4>
                  <div className="flex items-center gap-2">
                    <Badge variant="emerald" size="sm">Diamond Tier</Badge>
                  </div>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* CALL TO ACTION                                       */}
      {/* ---------------------------------------------------- */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="relative rounded-3xl overflow-hidden glass-panel p-10 sm:p-14 border border-brand-cyan/40 text-center shadow-[0_0_80px_rgba(0,240,255,0.2)]">
            <div className="absolute -top-32 -left-32 w-64 h-64 bg-brand-cyan/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <Badge variant="cyan" pulse icon={Sparkles}>
                ARENA OPEN 24/7
              </Badge>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Ready to Become the Ultimate <span className="gradient-text-cyan">Coding Champion?</span>
              </h2>

              <p className="text-sm sm:text-base text-txt-secondary">
                Join over 10,000+ developers battling AI bots right now. Free to play, zero setup required.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link to="/register">
                  <Button
                    variant="cyan"
                    size="lg"
                    icon={Swords}
                  >
                    Start Playing
                  </Button>
                </Link>
                
                <a href="#features">
                  <Button
                    variant="secondary"
                    size="lg"
                  >
                    Learn More
                  </Button>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FOOTER                                               */}
      {/* ---------------------------------------------------- */}
      <footer className="border-t border-white/10 py-12 bg-surface-hover/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Brand Column */}
            <div className="space-y-4 md:col-span-1">
              <a href="#home" className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan">
                  <Swords className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-lg tracking-wider text-txt-primary">
                  CODE <span className="gradient-text-cyan">ARENA</span>
                </span>
              </a>
              <p className="text-xs text-txt-secondary leading-relaxed">
                The premier AI coding battle platform for competitive programmers and software engineers.
              </p>
            </div>

            {/* Navigation Links */}
            <div>
              <h4 className="text-xs font-bold text-txt-primary uppercase tracking-wider mb-4">Platform</h4>
              <ul className="space-y-2.5 text-xs text-txt-secondary">
                <li><a href="#home" className="hover:text-brand-cyan transition-colors">Home</a></li>
                <li><a href="#features" className="hover:text-brand-cyan transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-brand-cyan transition-colors">How It Works</a></li>
                <li><a href="#stats" className="hover:text-brand-cyan transition-colors">Statistics</a></li>
              </ul>
            </div>

            {/* Community Links */}
            <div>
              <h4 className="text-xs font-bold text-txt-primary uppercase tracking-wider mb-4">Community</h4>
              <ul className="space-y-2.5 text-xs text-txt-secondary">
                <li><a href="#testimonials" className="hover:text-brand-cyan transition-colors">Player Reviews</a></li>
                <li><Link to="/leaderboard" className="hover:text-brand-cyan transition-colors">Leaderboard</Link></li>
                <li><a href="#discord" onClick={(e) => e.preventDefault()} className="hover:text-brand-cyan transition-colors">Discord Server</a></li>
              </ul>
            </div>

            {/* Social & Legal */}
            <div>
              <h4 className="text-xs font-bold text-txt-primary uppercase tracking-wider mb-4">Social & Legal</h4>
              <div className="flex items-center gap-3 mb-4">
                <a href="#github" onClick={(e) => e.preventDefault()} className="p-2 rounded-xl glass-panel text-txt-secondary hover:text-brand-cyan" title="GitHub">
                  <GitBranch className="w-4 h-4" />
                </a>
                <a href="#twitter" onClick={(e) => e.preventDefault()} className="p-2 rounded-xl glass-panel text-txt-secondary hover:text-brand-cyan" title="Twitter / X">
                  <Share2 className="w-4 h-4" />
                </a>
                <a href="#discord" onClick={(e) => e.preventDefault()} className="p-2 rounded-xl glass-panel text-txt-secondary hover:text-brand-cyan" title="Discord">
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-txt-muted">
                <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-txt-primary">Privacy Policy</a>
                <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-txt-primary">Terms of Service</a>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-txt-muted">
            <p>© {new Date().getFullYear()} Code Arena. All rights reserved.</p>
            <p className="font-mono">Built with React, Vite & Tailwind CSS</p>
          </div>

        </div>
      </footer>

      {/* ---------------------------------------------------- */}
      {/* INTERACTIVE DEMO MODAL                               */}
      {/* ---------------------------------------------------- */}
      <Modal
        isOpen={Boolean(activeModal)}
        onClose={() => setActiveModal(null)}
        title={
          activeModal === 'demo'
            ? 'Code Arena Gameplay Demo'
            : activeModal === 'login'
            ? 'Gamer Login'
            : activeModal === 'register'
            ? 'Join the Code Arena'
            : 'Start Matchmaking'
        }
        subtitle="Phase 2 Frontend Prototype Preview"
        footer={
          <Button variant="cyan" onClick={() => setActiveModal(null)}>
            Got it!
          </Button>
        }
      >
        <div className="space-y-4 py-2">
          <div className="p-4 rounded-xl bg-surface-hover/60 border border-brand-cyan/30 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-txt-primary">Landing Page Preview Complete</p>
              <p className="text-txt-secondary leading-relaxed">
                {activeModal === 'demo' && 'You clicked Watch Demo! In the full app, this launches an interactive video tour of live 1v1 AI coding battles.'}
                {activeModal === 'login' && 'You clicked Login! Authentication flows are reserved for future phases.'}
                {activeModal === 'register' && 'You clicked Register! Gamer registration modals will be integrated in upcoming phases.'}
                {activeModal === 'play' && 'You clicked Start Playing! Matchmaking arena screens will open when battle rooms are connected.'}
              </p>
            </div>
          </div>
        </div>
      </Modal>

    </div>
  );
}
