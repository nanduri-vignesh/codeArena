import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Swords,
  Shield,
  Zap,
  Flame,
  Clock,
  HelpCircle,
  SkipForward,
  Pause,
  Play,
  LogOut,
  CheckCircle2,
  XCircle,
  Sparkles,
  Bot,
  Trophy,
  Coins,
  Bell,
  ArrowRight,
  Terminal,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card, Badge, Avatar, ThemeToggle } from '../ui';

const mockQuestions = [
  {
    id: 1,
    difficulty: 'EASY',
    title: 'What will be the output of `print(type([]) is list)` in Python?',
    language: 'python',
    code: `# Python Type Inspection
print(type([]) is list)
print(isinstance([], list))`,
    options: [
      { id: 'A', text: 'True and True', isCorrect: true, key: '1' },
      { id: 'B', text: 'True and False', isCorrect: false, key: '2' },
      { id: 'C', text: 'False and True', isCorrect: false, key: '3' },
      { id: 'D', text: 'TypeError', isCorrect: false, key: '4' },
    ],
    hint: 'In Python, [] instantiates a built-in list object, so its type is exactly list.',
  },
  {
    id: 2,
    difficulty: 'EASY',
    title: 'What is the result of `"5" + 3` and `"5" - 3` in JavaScript?',
    language: 'javascript',
    code: `// JavaScript Type Coercion
const add = "5" + 3;
const sub = "5" - 3;

console.log(add, sub);`,
    options: [
      { id: 'A', text: '"53" and 2', isCorrect: true, key: '1' },
      { id: 'B', text: '8 and 2', isCorrect: false, key: '2' },
      { id: 'C', text: '"53" and "53"', isCorrect: false, key: '3' },
      { id: 'D', text: 'NaN and 2', isCorrect: false, key: '4' },
    ],
    hint: 'The + operator concatenates strings, whereas the - operator converts string operands to numbers.',
  },
  {
    id: 3,
    difficulty: 'MEDIUM',
    title: 'What is the output of the following C pointer operation program?',
    language: 'c',
    code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40};
    int *ptr = arr;
    
    // Evaluation order and increment operators
    printf("%d, %d\\n", *ptr++, *++ptr);
    return 0;
}`,
    options: [
      { id: 'A', text: '10, 30', isCorrect: true, key: '1' },
      { id: 'B', text: '10, 20', isCorrect: false, key: '2' },
      { id: 'C', text: '20, 30', isCorrect: false, key: '3' },
      { id: 'D', text: 'Undefined / Compilation Error', isCorrect: false, key: '4' },
    ],
    hint: 'Remember that argument evaluation in printf is right-to-left in standard C calling conventions, and ++ptr increments before dereferencing.',
  },
  {
    id: 4,
    difficulty: 'MEDIUM',
    title: 'What is the worst-case time complexity of QuickSort on an already sorted array with first element pivot?',
    language: 'python',
    code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[0]
    left = [x for x in arr[1:] if x <= pivot]
    right = [x for x in arr[1:] if x > pivot]
    return quick_sort(left) + [pivot] + quick_sort(right)`,
    options: [
      { id: 'A', text: 'O(N log N)', isCorrect: false, key: '1' },
      { id: 'B', text: 'O(N²)', isCorrect: true, key: '2' },
      { id: 'C', text: 'O(N)', isCorrect: false, key: '3' },
      { id: 'D', text: 'O(1)', isCorrect: false, key: '4' },
    ],
    hint: 'When the array is already sorted and pivot is arr[0], one partition receives 0 elements and the other N-1, creating unbalanced recursion.',
  },
  {
    id: 5,
    difficulty: 'HARD',
    title: 'What will be the output of `typeof NaN` and `NaN === NaN` in JavaScript?',
    language: 'javascript',
    code: `// JavaScript Type Coercion & Special Values
const val = NaN;

console.log(typeof val);
console.log(val === NaN);`,
    options: [
      { id: 'A', text: "'number' and false", isCorrect: true, key: '1' },
      { id: 'B', text: "'nan' and true", isCorrect: false, key: '2' },
      { id: 'C', text: "'undefined' and false", isCorrect: false, key: '3' },
      { id: 'D', text: "'object' and true", isCorrect: false, key: '4' },
    ],
    hint: 'In IEEE 754 floating point spec, NaN is of type number, but NaN is defined to be unequal to any value including itself.',
  },
  {
    id: 6,
    difficulty: 'HARD',
    title: 'What happens when `delete` is used instead of `delete[]` on an array allocated with `new int[10]` in C++?',
    language: 'cpp',
    code: `// C++ Dynamic Memory Allocation
int* arr = new int[10];

// Deallocating array with scalar delete
delete arr;`,
    options: [
      { id: 'A', text: 'Undefined Behavior', isCorrect: true, key: '1' },
      { id: 'B', text: 'Deallocates only the first element without error', isCorrect: false, key: '2' },
      { id: 'C', text: 'Compilation Error', isCorrect: false, key: '3' },
      { id: 'D', text: 'Automatically calls array destructor', isCorrect: false, key: '4' },
    ],
    hint: 'Using scalar delete on array allocations invokes undefined behavior per the C++ standard.',
  },
  {
    id: 7,
    difficulty: 'HARD',
    title: 'Which state does a Java thread enter when calling `wait()` inside a synchronized block?',
    language: 'java',
    code: `// Java Multithreading & Synchronization
synchronized(lock) {
    lock.wait();
}`,
    options: [
      { id: 'A', text: 'WAITING (and releases the lock)', isCorrect: true, key: '1' },
      { id: 'B', text: 'BLOCKED (and keeps the lock)', isCorrect: false, key: '2' },
      { id: 'C', text: 'RUNNABLE (and retains CPU time)', isCorrect: false, key: '3' },
      { id: 'D', text: 'TERMINATED', isCorrect: false, key: '4' },
    ],
    hint: 'Calling wait() causes the current thread to release the monitor lock and enter the WAITING state until notified.',
  },
  {
    id: 8,
    difficulty: 'EXPERT',
    title: 'What is the auxiliary space complexity of finding the Lowest Common Ancestor (LCA) in a balanced BST using recursion?',
    language: 'python',
    code: `def lca(root, p, q):
    if not root:
        return None
    if p.val < root.val and q.val < root.val:
        return lca(root.left, p, q)
    if p.val > root.val and q.val > root.val:
        return lca(root.right, p, q)
    return root`,
    options: [
      { id: 'A', text: 'O(log N) for call stack space', isCorrect: true, key: '1' },
      { id: 'B', text: 'O(1) auxiliary space', isCorrect: false, key: '2' },
      { id: 'C', text: 'O(N) auxiliary space', isCorrect: false, key: '4' },
      { id: 'D', text: 'O(N log N)', isCorrect: false, key: '3' },
    ],
    hint: 'In a balanced BST, the maximum recursion call stack depth equals the height of the tree, which is O(log N).',
  },
  {
    id: 9,
    difficulty: 'EXPERT',
    title: 'What is the time complexity of solving 0/1 Knapsack using Dynamic Programming with N items and capacity W?',
    language: 'cpp',
    code: `// 0/1 Knapsack DP Table Computation
int dp[N + 1][W + 1];
for (int i = 1; i <= N; i++) {
    for (int w = 1; w <= W; w++) {
        if (weights[i-1] <= w)
            dp[i][w] = max(values[i-1] + dp[i-1][w-weights[i-1]], dp[i-1][w]);
        else
            dp[i][w] = dp[i-1][w];
    }
}`,
    options: [
      { id: 'A', text: 'O(N × W) pseudo-polynomial', isCorrect: true, key: '1' },
      { id: 'B', text: 'O(2ⁿ) exponential', isCorrect: false, key: '2' },
      { id: 'C', text: 'O(N log W)', isCorrect: false, key: '3' },
      { id: 'D', text: 'O(N + W)', isCorrect: false, key: '4' },
    ],
    hint: 'The DP algorithm fills a 2D matrix of size (N+1) x (W+1), running in O(N*W) time.',
  },
  {
    id: 10,
    difficulty: 'RADIANT',
    title: 'Which graph algorithm computes single-source shortest paths in a weighted graph that may contain negative edge weights (without negative cycles)?',
    language: 'python',
    code: `# Single-Source Shortest Path Algorithm
def shortest_paths(graph, source):
    dist = {v: float('inf') for v in graph}
    dist[source] = 0
    for _ in range(len(graph) - 1):
        for u, v, w in graph.edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist`,
    options: [
      { id: 'A', text: 'Bellman-Ford Algorithm', isCorrect: true, key: '1' },
      { id: 'B', text: "Dijkstra's Algorithm", isCorrect: false, key: '2' },
      { id: 'C', text: 'Floyd-Warshall Algorithm', isCorrect: false, key: '3' },
      { id: 'D', text: "Kruskal's Algorithm", isCorrect: false, key: '4' },
    ],
    hint: 'Bellman-Ford relaxes all edges V-1 times and correctly handles negative edge weights.',
  },
];

export function BattleArena() {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem('code_arena_user');
  const user = storedUser ? JSON.parse(storedUser) : { username: 'Vignesh_Dev', name: 'Vignesh' };
  
  // Battle state
  const [questionIdx, setQuestionIdx] = useState(0);
  const [playerHP, setPlayerHP] = useState(100);
  const [enemyHP, setEnemyHP] = useState(70);
  const [playerMP, setPlayerMP] = useState(85);
  const [enemyMP, setEnemyMP] = useState(90);
  const [score, setScore] = useState(1250);
  const [combo, setCombo] = useState(3);
  const [streak, setStreak] = useState(7);
  const [timeLeft, setTimeLeft] = useState(45);
  const [isPaused, setIsPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [copied, setCopied] = useState(false);

  // Answer interaction states
  const [selectedOption, setSelectedOption] = useState(null);
  const [answerStatus, setAnswerStatus] = useState(null); // 'correct' | 'wrong'
  const [battleLogs, setBattleLogs] = useState([
    { id: 1, type: 'start', text: `⚔️ Battle Started! ${user.username} vs Claude 3.7 AI` },
    { id: 2, type: 'info', text: '⚡ Match In Progress (+100 XP per correct solution)' },
  ]);

  const currentQ = mockQuestions[questionIdx];

  // Countdown timer loop
  useEffect(() => {
    if (isPaused || selectedOption !== null) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, selectedOption, questionIdx]);

  // Keyboard shortcut listener for options (1, 2, 3, 4)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (selectedOption !== null || isPaused) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const optIndex = parseInt(e.key, 10) - 1;
        if (currentQ.options[optIndex]) {
          handleSelectOption(currentQ.options[optIndex]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedOption, isPaused, currentQ]);

  const handleTimeOut = () => {
    setAnswerStatus('wrong');
    setPlayerHP((prev) => Math.max(0, prev - 25));
    setCombo(0);
    addLog('⏰ Time expired! -25 HP (Combo Reset)', 'error');
  };

  const handleSelectOption = (opt) => {
    if (selectedOption !== null) return;
    setSelectedOption(opt.id);

    if (opt.isCorrect) {
      setAnswerStatus('correct');
      const bonusScore = Math.floor(timeLeft * 10) + 200;
      setScore((prev) => prev + bonusScore);
      setCombo((prev) => prev + 1);
      setEnemyHP((prev) => Math.max(0, prev - 35));
      addLog(`✔ Correct Answer! -35 Enemy HP (+${bonusScore} PTS, Combo x${combo + 1})`, 'success');
    } else {
      setAnswerStatus('wrong');
      setPlayerHP((prev) => Math.max(0, prev - 20));
      setCombo(0);
      addLog(`❌ Incorrect Answer! -20 HP (Combo Reset)`, 'error');
    }
  };

  const handleNextQuestion = () => {
    if (questionIdx < mockQuestions.length - 1) {
      setQuestionIdx(questionIdx + 1);
      setSelectedOption(null);
      setAnswerStatus(null);
      setTimeLeft(45);
      setShowHint(false);
    } else {
      addLog('🏆 VICTORY! All questions completed!', 'success');
      setTimeout(() => {
        navigate('/battle-result', {
          state: {
            victory: true,
            xp: 450,
            coins: 250,
            accuracy: 94,
            questionsSolved: '10 / 10',
            timeTaken: '03:45',
            combo: 'x8 Streak',
            rank: 'Radiant #14',
            opponent: 'Claude 3.7 AI',
          },
        });
      }, 1500);
    }
  };

  const handleSkipQuestion = () => {
    addLog('⏩ Question Skipped. No XP awarded.', 'info');
    handleNextQuestion();
  };

  const addLog = (text, type = 'info') => {
    setBattleLogs((prev) => [{ id: Date.now(), text, type }, ...prev]);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentQ.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const timerProgress = (timeLeft / 45) * 100;

  return (
    <div className="min-h-screen bg-bg-base text-txt-primary flex flex-col cyber-grid relative overflow-hidden select-none antialiased">
      
      {/* AAA Esport Ambient Glow Atmosphere */}
      <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-brand-cyan/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-40 w-[600px] h-[600px] bg-brand-purple/15 rounded-full blur-[160px] pointer-events-none" />

      {/* ---------------------------------------------------- */}
      {/* TOP NAVIGATION BAR                                   */}
      {/* ---------------------------------------------------- */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link to="/dashboard" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-xl">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all">
            <Swords className="w-5 h-5 text-brand-cyan group-hover:rotate-12 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-base tracking-wider text-txt-primary">CODE</span>
              <span className="font-extrabold text-base tracking-wider gradient-text-cyan">ARENA</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase font-mono text-txt-muted -mt-1">1v1 AAA Esports Duel</p>
          </div>
        </Link>

        {/* Center HUD Stats Pill */}
        <div className="hidden md:flex items-center gap-6 px-4 py-1.5 rounded-2xl glass-panel border border-brand-cyan/30 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-brand-cyan" />
            <span className="text-txt-muted">Level:</span>
            <span className="font-bold text-txt-primary">Lvl 42</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-brand-purple" />
            <span className="text-txt-muted">XP:</span>
            <span className="font-bold text-brand-purple">8,450 XP</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-amber-400" />
            <span className="text-txt-muted">Gold:</span>
            <span className="font-bold text-amber-400">12,450</span>
          </div>
        </div>

        {/* Right Navigation Utilities */}
        <div className="flex items-center gap-3">
          <Badge variant="cyan" size="sm" icon={HelpCircle} className="cursor-pointer">
            How To Play (Key H)
          </Badge>
          <ThemeToggle />
          <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-white/10">
            <Avatar size="sm" rank="radiant" status="in_battle" name="Vignesh" />
            <span className="text-xs font-bold text-txt-primary hidden sm:inline">Vignesh_Dev</span>
          </Link>
        </div>

      </header>

      {/* ---------------------------------------------------- */}
      {/* MAIN BATTLE ARENA GRID (LEFT - CENTER - RIGHT)        */}
      {/* ---------------------------------------------------- */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* -------------------------------------------------- */}
        {/* LEFT PANEL: PLAYER CARD & SEGMENTED HUD BARS       */}
        {/* -------------------------------------------------- */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="glass-panel p-5 rounded-3xl border border-brand-cyan/40 shadow-[0_0_35px_rgba(0,240,255,0.15)] relative overflow-hidden space-y-5">
            
            <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-2xl bg-brand-cyan/20 text-brand-cyan text-[10px] font-mono font-bold uppercase tracking-wider border-b border-l border-brand-cyan/30">
              PLAYER 1 (YOU)
            </div>

            {/* Player Avatar & Profile */}
            <div className="flex items-center gap-3 pt-2">
              <Avatar size="lg" rank="radiant" status="in_battle" name={user.name} />
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-base font-extrabold text-txt-primary tracking-wide">{user.username}</h3>
                </div>
                <Badge variant="cyan" size="sm">Radiant Tier</Badge>
                <p className="text-[10px] text-txt-muted font-mono mt-0.5">Lvl {user.level || 42} Code Architect</p>
              </div>
            </div>

            {/* Segmented Valorant-Style Health Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-txt-secondary font-bold flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  HEALTH (HP)
                </span>
                <span className={`font-extrabold ${playerHP <= 30 ? 'text-rose-500 animate-pulse' : 'text-emerald-400'}`}>
                  {playerHP} / 100
                </span>
              </div>

              <div className="relative w-full h-3.5 bg-surface-hover rounded-lg overflow-hidden p-0.5 border border-slate-700/60 flex items-center">
                {/* Segmented notches overlay */}
                <div className="absolute inset-0 z-10 flex justify-between px-1 pointer-events-none">
                  {[...Array(10)].map((_, idx) => (
                    <div key={idx} className="w-[1px] h-full bg-slate-950/60" />
                  ))}
                </div>

                <motion.div
                  animate={{ width: `${playerHP}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className={`h-full rounded-md shadow-md ${
                    playerHP <= 30
                      ? 'bg-gradient-to-r from-rose-600 to-red-500 shadow-[0_0_15px_rgba(244,63,94,0.9)] animate-pulse'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_15px_rgba(16,185,129,0.8)]'
                  }`}
                />
              </div>
            </div>

            {/* Segmented Energy Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-txt-secondary font-bold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-brand-cyan" />
                  ENERGY (MP)
                </span>
                <span className="text-brand-cyan font-extrabold">{playerMP} / 100</span>
              </div>

              <div className="relative w-full h-3 bg-surface-hover rounded-lg overflow-hidden p-0.5 border border-slate-700/60 flex items-center">
                <div className="absolute inset-0 z-10 flex justify-between px-1 pointer-events-none">
                  {[...Array(10)].map((_, idx) => (
                    <div key={idx} className="w-[1px] h-full bg-slate-950/60" />
                  ))}
                </div>

                <motion.div
                  animate={{ width: `${playerMP}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-gradient-to-r from-brand-cyan to-blue-500 rounded-md shadow-[0_0_12px_rgba(0,240,255,0.8)]"
                />
              </div>
            </div>

            {/* Score, Combo & Streak Stats */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center font-mono">
              <div className="p-2.5 rounded-2xl bg-surface-hover/60 border border-white/5">
                <span className="text-[10px] text-txt-muted block">SCORE</span>
                <span className="text-sm sm:text-base font-extrabold text-brand-cyan">{score}</span>
              </div>
              <div className="p-2.5 rounded-2xl bg-surface-hover/60 border border-white/5">
                <span className="text-[10px] text-txt-muted block">COMBO</span>
                <span className="text-sm sm:text-base font-extrabold text-amber-400">x{combo} 🔥</span>
              </div>
              <div className="p-2.5 rounded-2xl bg-surface-hover/60 border border-white/5">
                <span className="text-[10px] text-txt-muted block">STREAK</span>
                <span className="text-sm sm:text-base font-extrabold text-purple-400">{streak}W</span>
              </div>
            </div>

          </div>
        </aside>

        {/* -------------------------------------------------- */}
        {/* CENTER PANEL: QUESTION ARENA & INTERACTIVE OPTIONS  */}
        {/* -------------------------------------------------- */}
        <main className="lg:col-span-6 space-y-5">
          
          {/* Question Header Bar: Counter, Difficulty & Circular Countdown Timer */}
          <div className="glass-panel p-4 rounded-3xl border border-brand-cyan/30 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Badge variant="cyan" size="lg">
                Question {String(questionIdx + 1).padStart(2, '0')} / {String(mockQuestions.length).padStart(2, '0')}
              </Badge>
              <Badge variant={currentQ.difficulty === 'EXPERT' ? 'purple' : 'rose'}>
                {currentQ.difficulty}
              </Badge>
            </div>

            {/* Circular Progress Timer */}
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" className="text-slate-800" fill="transparent" />
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="currentColor"
                    strokeWidth="4"
                    className={timeLeft < 10 ? 'text-rose-500 animate-pulse' : 'text-brand-cyan'}
                    fill="transparent"
                    strokeDasharray={125.6}
                    strokeDashoffset={125.6 * (1 - timerProgress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className={`absolute font-mono font-extrabold text-xs ${timeLeft < 10 ? 'text-rose-400 animate-pulse' : 'text-txt-primary'}`}>
                  {timeLeft}s
                </span>
              </div>

              <button
                onClick={() => setIsPaused(!isPaused)}
                className="p-2 rounded-xl glass-panel text-txt-secondary hover:text-brand-cyan transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                title={isPaused ? 'Resume Battle' : 'Pause Battle'}
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Question Body Card */}
          <Card className="border-brand-cyan/30 space-y-4 shadow-[0_0_50px_rgba(0,0,0,0.6)]">
            <h2 className="text-base sm:text-lg font-bold text-txt-primary leading-snug">
              {currentQ.title}
            </h2>

            {/* Syntax Highlighted Code Snippet Block with Line Numbers & Copy Button */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-950/95 p-4 font-mono text-xs sm:text-sm text-slate-200">
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-800 text-[10px] text-txt-muted uppercase">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-brand-cyan" />
                  <span>Language: <strong className="text-brand-cyan">{currentQ.language}</strong></span>
                </div>
                
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 px-2 py-1 rounded-md bg-surface-hover hover:text-brand-cyan transition-colors text-[10px]"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Code Lines with Line Numbers */}
              <div className="flex gap-4 overflow-x-auto">
                <div className="select-none text-slate-600 text-right pr-2 border-r border-slate-800 space-y-1">
                  {currentQ.code.split('\n').map((_, idx) => (
                    <div key={idx}>{idx + 1}</div>
                  ))}
                </div>
                <pre className="whitespace-pre leading-relaxed text-brand-cyan/90 font-mono">
                  <code>{currentQ.code}</code>
                </pre>
              </div>
            </div>

            {/* Optional Code Hint Box */}
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-start gap-2.5"
                >
                  <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{currentQ.hint}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          {/* 4 Interactive Esport Option Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQ.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const isCorrectOpt = opt.isCorrect;

              let cardStyles = 'glass-panel border-slate-700/50 hover:border-brand-cyan/70 hover:bg-surface-hover hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]';

              if (selectedOption !== null) {
                if (isSelected) {
                  if (answerStatus === 'correct') {
                    cardStyles = 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.6)] ring-2 ring-emerald-400/50';
                  } else {
                    cardStyles = 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-[0_0_30px_rgba(244,63,94,0.6)] ring-2 ring-rose-500/50 animate-shake';
                  }
                } else if (isCorrectOpt) {
                  cardStyles = 'bg-emerald-500/15 border-emerald-500/60 text-emerald-400';
                } else {
                  cardStyles = 'opacity-35 glass-panel';
                }
              }

              return (
                <motion.button
                  key={opt.id}
                  whileHover={{ scale: selectedOption === null ? 1.02 : 1 }}
                  whileTap={{ scale: selectedOption === null ? 0.98 : 1 }}
                  onClick={() => handleSelectOption(opt)}
                  disabled={selectedOption !== null}
                  className={`
                    p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan
                    ${cardStyles}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-surface-hover border border-white/10 flex items-center justify-center font-mono font-bold text-xs shrink-0 text-brand-cyan group-hover:border-brand-cyan/50 group-hover:bg-brand-cyan/15 transition-all">
                      {opt.id}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-txt-primary">{opt.text}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-txt-muted px-1.5 py-0.5 rounded bg-surface-hover border border-white/5">
                      Key [{opt.key}]
                    </span>
                    {selectedOption !== null && isSelected && (
                      <div>
                        {answerStatus === 'correct' ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                        )}
                      </div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Action Control Buttons Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                icon={HelpCircle}
                onClick={() => setShowHint(!showHint)}
              >
                {showHint ? 'Hide Hint' : 'Hint'}
              </Button>

              <Button
                variant="outline"
                size="sm"
                icon={SkipForward}
                onClick={handleSkipQuestion}
              >
                Skip
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="danger"
                size="sm"
                icon={LogOut}
                onClick={() => navigate('/dashboard')}
              >
                Exit
              </Button>

              <Button
                variant="cyan"
                size="sm"
                icon={ArrowRight}
                onClick={handleNextQuestion}
                isDisabled={selectedOption === null && timeLeft > 0}
              >
                Next Question
              </Button>
            </div>
          </div>

        </main>

        {/* -------------------------------------------------- */}
        {/* RIGHT PANEL: ENEMY AI CARD & LIVE BATTLE LOG        */}
        {/* -------------------------------------------------- */}
        <aside className="lg:col-span-3 space-y-4">
          
          {/* Enemy AI Robot Card */}
          <div className="glass-panel p-5 rounded-3xl border border-purple-500/40 shadow-[0_0_35px_rgba(168,85,247,0.15)] relative overflow-hidden space-y-5">
            
            <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-2xl bg-purple-500/20 text-purple-400 text-[10px] font-mono font-bold uppercase tracking-wider border-b border-l border-purple-500/30">
              AI OPPONENT
            </div>

            {/* Enemy Graphic & Avatar */}
            <div className="flex items-center gap-3 pt-2">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.7)]">
                <img src="/enemy-robot.png" alt="Claude 3.7 AI Enemy" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-txt-primary">Claude 3.7 AI</h3>
                <Badge variant="purple" size="sm">Radiant Bot</Badge>
                <p className="text-[10px] text-txt-muted font-mono mt-0.5">Hard AI • 98% Accuracy</p>
              </div>
            </div>

            {/* Segmented Enemy Health Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-txt-secondary font-bold flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-purple-400" />
                  ENEMY HP
                </span>
                <span className="text-purple-400 font-extrabold">{enemyHP} / 100</span>
              </div>

              <div className="relative w-full h-3.5 bg-surface-hover rounded-lg overflow-hidden p-0.5 border border-slate-700/60 flex items-center">
                <div className="absolute inset-0 z-10 flex justify-between px-1 pointer-events-none">
                  {[...Array(10)].map((_, idx) => (
                    <div key={idx} className="w-[1px] h-full bg-slate-950/60" />
                  ))}
                </div>

                <motion.div
                  animate={{ width: `${enemyHP}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-md shadow-[0_0_15px_rgba(168,85,247,0.8)]"
                />
              </div>
            </div>

            {/* Segmented Enemy Energy Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-txt-secondary font-bold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  ENEMY MP
                </span>
                <span className="text-amber-400 font-extrabold">{enemyMP} / 100</span>
              </div>

              <div className="relative w-full h-3 bg-surface-hover rounded-lg overflow-hidden p-0.5 border border-slate-700/60 flex items-center">
                <div className="absolute inset-0 z-10 flex justify-between px-1 pointer-events-none">
                  {[...Array(10)].map((_, idx) => (
                    <div key={idx} className="w-[1px] h-full bg-slate-950/60" />
                  ))}
                </div>

                <motion.div
                  animate={{ width: `${enemyMP}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-md shadow-[0_0_12px_rgba(245,158,11,0.8)]"
                />
              </div>
            </div>

            {/* AI Status Badge */}
            <div className="p-3 rounded-2xl bg-surface-hover/50 border border-white/5 text-center">
              <span className="text-[10px] text-txt-muted font-mono block uppercase">BATTLE STATUS</span>
              <span className="text-xs font-bold text-emerald-400 animate-pulse font-mono">
                ACTIVE DUEL IN PROGRESS
              </span>
            </div>

          </div>

          {/* Live Battle Log Feed Card */}
          <Card title="Live Battle Log" subtitle="Real-time match events" icon={Terminal}>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              <AnimatePresence>
                {battleLogs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-2 rounded-xl text-[11px] font-mono border ${
                      log.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : log.type === 'error'
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                        : 'bg-surface-hover/60 border-white/5 text-txt-secondary'
                    }`}
                  >
                    {log.text}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </Card>

        </aside>

      </div>

    </div>
  );
}
