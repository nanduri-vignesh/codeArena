import React, { useState } from 'react';
import { HelpCircle, Swords, Keyboard, Trophy, Zap, X, BookOpen, CheckCircle2 } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { Badge } from './Badge';

export function HelpModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('howtoplay'); // 'howtoplay' | 'shortcuts' | 'progression'

  return (
    <>
      {/* Floating ? Help Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-brand-cyan/20 border border-brand-cyan/50 text-brand-cyan shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-110 hover:bg-brand-cyan/30 transition-all cursor-pointer group"
        title="Need Help? Open Platform Guide & Shortcuts"
      >
        <HelpCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>

      {/* Interactive Platform Help Modal */}
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Code Arena Player Guide & Assistance"
        subtitle="Master the 1v1 AI battle system in seconds"
        footer={
          <Button variant="cyan" onClick={() => setIsOpen(false)}>
            Got It! Start Playing
          </Button>
        }
      >
        <div className="space-y-4 py-2">
          
          {/* Helper Tabs */}
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <button
              onClick={() => setActiveTab('howtoplay')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'howtoplay' ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40' : 'text-txt-secondary hover:text-txt-primary'
              }`}
            >
              How To Play
            </button>
            <button
              onClick={() => setActiveTab('shortcuts')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'shortcuts' ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40' : 'text-txt-secondary hover:text-txt-primary'
              }`}
            >
              Keyboard Shortcuts
            </button>
            <button
              onClick={() => setActiveTab('progression')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'progression' ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40' : 'text-txt-secondary hover:text-txt-primary'
              }`}
            >
              XP & Rankings
            </button>
          </div>

          {/* TAB 1: HOW TO PLAY */}
          {activeTab === 'howtoplay' && (
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-1">
                <h4 className="font-bold text-brand-cyan flex items-center gap-2">
                  <span>1. Choose Your Opponent</span>
                </h4>
                <p className="text-txt-secondary leading-relaxed">
                  Select between Easy Training Bots, Medium AI, or Hard Radiant Bots in the Battle Arena.
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-1">
                <h4 className="font-bold text-emerald-400 flex items-center gap-2">
                  <span>2. Solve Code Questions</span>
                </h4>
                <p className="text-txt-secondary leading-relaxed">
                  Read the code snippet, analyze time/space complexity, and select the correct output within 45 seconds.
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-1">
                <h4 className="font-bold text-amber-400 flex items-center gap-2">
                  <span>3. Reduce Enemy HP</span>
                </h4>
                <p className="text-txt-secondary leading-relaxed">
                  Correct answers damage the AI opponent (-35 HP) and build your combo multiplier. Wrong answers reduce your HP (-20 HP).
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: KEYBOARD SHORTCUTS */}
          {activeTab === 'shortcuts' && (
            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-hover/60 border border-white/5">
                <span className="text-txt-secondary">Select Option A / B / C / D</span>
                <span className="px-2 py-1 rounded bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan font-bold">Key 1, 2, 3, 4</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-hover/60 border border-white/5">
                <span className="text-txt-secondary">Show Question Hint</span>
                <span className="px-2 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold">Key H</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-hover/60 border border-white/5">
                <span className="text-txt-secondary">Proceed to Next Question</span>
                <span className="px-2 py-1 rounded bg-purple-500/20 border border-purple-500/40 text-purple-400 font-bold">Key Space</span>
              </div>
            </div>
          )}

          {/* TAB 3: PROGRESSION */}
          {activeTab === 'progression' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-surface-hover/50 border border-white/5">
                <Zap className="w-5 h-5 text-brand-purple shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-txt-primary">XP & Level Ups</h4>
                  <p className="text-txt-secondary">Win battles to earn XP. Every level up unlocks new avatar frames, titles, and gold rewards.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-surface-hover/50 border border-white/5">
                <Trophy className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-txt-primary">Radiant Leaderboard</h4>
                  <p className="text-txt-secondary">Compete globally to reach Rank #1 Radiant tier and earn seasonal champion trophies.</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </Modal>
    </>
  );
}
