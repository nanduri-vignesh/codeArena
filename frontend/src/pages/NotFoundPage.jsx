import React from 'react';
import { motion } from 'framer-motion';
import { Swords, Home, LayoutDashboard, ShieldAlert, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Badge, ThemeToggle } from '../components/ui';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-bg-base text-txt-primary flex flex-col justify-between p-6 cyber-grid relative overflow-hidden antialiased">
      
      {/* Top Header Logo & Theme Toggle */}
      <header className="flex items-center justify-between max-w-7xl mx-auto w-full z-10">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan">
            <Swords className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-lg text-txt-primary">
            CODE <span className="gradient-text-cyan">ARENA</span>
          </span>
        </Link>

        <ThemeToggle />
      </header>

      {/* Center 404 Hero Card */}
      <main className="my-auto max-w-2xl mx-auto text-center space-y-6 z-10 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative inline-block"
        >
          <div className="text-8xl sm:text-9xl font-black font-mono gradient-text-cyan tracking-widest drop-shadow-[0_0_30px_rgba(0,240,255,0.6)]">
            404
          </div>
          <div className="absolute -top-3 -right-3">
            <Badge variant="rose" pulse icon={ShieldAlert}>SECTOR LOST</Badge>
          </div>
        </motion.div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-txt-primary">
            Arena Sector Not Found
          </h1>
          <p className="text-sm text-txt-secondary max-w-md mx-auto leading-relaxed">
            The coding challenge, duel room, or page you are looking for has been dereferenced or moved to an archived memory address.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link to="/">
            <Button variant="cyan" icon={Home}>
              Return to Home
            </Button>
          </Link>

          <Link to="/dashboard">
            <Button variant="secondary" icon={LayoutDashboard}>
              Open Dashboard
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer Notice */}
      <footer className="text-center text-xs text-txt-muted z-10">
        © {new Date().getFullYear()} Code Arena. Error 404 Handler.
      </footer>

    </div>
  );
}
