import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Swords,
  Trophy,
  Search,
  Sparkles,
  Flame,
  Zap,
  Globe2,
  Users,
  Code,
  CheckCircle2,
  Filter,
  ArrowUpDown,
  ChevronRight,
  TrendingUp,
  Award,
  Crown,
  Medal,
  Star,
  X,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, Avatar, Badge, Input, ThemeToggle, Modal } from '../ui';
import {
  mockGlobalPlayers,
  rankTiersData,
  mockRecentTopAchievements,
} from '../../data/mockLeaderboardData';

export function LeaderboardMain() {
  const [timeframe, setTimeframe] = useState('All Time'); // 'Daily' | 'Weekly' | 'Monthly' | 'All Time'
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [sortBy, setSortBy] = useState('xp'); // 'xp' | 'wins' | 'accuracy' | 'battles'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState(null); // Profile preview modal

  // Filter and sort player list
  const filteredPlayers = mockGlobalPlayers
    .filter((player) => {
      const matchSearch =
        player.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        player.country.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'wins') return b.wins - a.wins;
      if (sortBy === 'accuracy') return parseFloat(b.accuracy) - parseFloat(a.accuracy);
      if (sortBy === 'battles') return b.totalBattles - a.totalBattles;
      return b.xp - a.xp; // default Highest XP
    });

  const top3 = mockGlobalPlayers.slice(0, 3);
  const loggedInUser = mockGlobalPlayers.find((p) => p.isUser);

  return (
    <div className="min-h-screen bg-bg-base text-txt-primary flex flex-col cyber-grid antialiased select-none">
      
      {/* ---------------------------------------------------- */}
      {/* TOP NAVIGATION BAR                                   */}
      {/* ---------------------------------------------------- */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <Link to="/dashboard" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all">
            <Swords className="w-5 h-5 text-brand-cyan" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-wider text-txt-primary">CODE</span>
              <span className="font-extrabold text-base tracking-wider gradient-text-cyan">ARENA</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase font-mono text-txt-muted -mt-1">Global Leaderboard</p>
          </div>
        </Link>

        {/* Center Search Input */}
        <div className="flex-1 max-w-md hidden md:block">
          <Input
            placeholder="Search global player by name or country..."
            icon={Search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-1.5 text-xs bg-surface-hover/40"
          />
        </div>

        {/* Right Utilities */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-white/10">
            <Avatar size="sm" rank="radiant" status="online" name="Vignesh" />
            <span className="text-xs font-bold text-txt-primary hidden sm:inline">Vignesh_Dev</span>
          </Link>
        </div>

      </header>

      {/* ---------------------------------------------------- */}
      {/* MAIN CONTAINER (CONTENT + RIGHT SIDEBAR)             */}
      {/* ---------------------------------------------------- */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-8 relative z-10">
        
        {/* Main Content Area */}
        <main className="flex-1 space-y-8">
          
          {/* -------------------------------------------------- */}
          {/* PAGE HEADER & TROPHY PODIUM BANNER                 */}
          {/* -------------------------------------------------- */}
          <section className="relative rounded-3xl overflow-hidden glass-panel border border-brand-cyan/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.15)]">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <Badge variant="cyan" pulse icon={Trophy}>
                  SEASON 01 RANKINGS
                </Badge>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  🏆 Global <span className="gradient-text-cyan">Leaderboard</span>
                </h1>
                <p className="text-xs sm:text-sm text-txt-secondary leading-relaxed">
                  Compete with the top programmers around the world. Battle AI bots, earn XP, and climb the Radiant global ladder.
                </p>
              </div>

              {/* Graphic Banner */}
              <div className="w-full sm:w-64 h-32 rounded-2xl overflow-hidden glass-panel border border-brand-cyan/30 shadow-lg shrink-0">
                <img src="/trophy-podium.png" alt="Trophy Podium" className="w-full h-full object-cover" />
              </div>
            </div>
          </section>

          {/* -------------------------------------------------- */}
          {/* TOP 3 PODIUM SECTION                               */}
          {/* -------------------------------------------------- */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-txt-primary">Season Champions Podium</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              
              {/* RANK 2 PODIUM (SILVER) */}
              <div className="order-2 md:order-1 glass-panel p-6 rounded-3xl border border-slate-300/40 shadow-[0_0_30px_rgba(203,213,225,0.2)] relative text-center space-y-3 hover:-translate-y-1 transition-transform cursor-pointer" onClick={() => setSelectedPlayer(top3[1])}>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-700 border border-slate-300/60 text-slate-200 font-extrabold font-mono text-xs shadow-md">
                  🥈 RANK 2
                </div>
                <Avatar size="xl" rank="radiant" status={top3[1].status} name={top3[1].username} className="mx-auto pt-2" />
                <div>
                  <h3 className="text-lg font-extrabold text-txt-primary">{top3[1].username}</h3>
                  <span className="text-xs text-txt-muted font-mono">{top3[1].country}</span>
                </div>
                <Badge variant="cyan" size="sm">Radiant Tier</Badge>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-xs">
                  <div>
                    <span className="text-[10px] text-txt-muted block">XP</span>
                    <strong className="text-brand-cyan">{top3[1].xp.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-txt-muted block">WIN RATE</span>
                    <strong className="text-emerald-400">{top3[1].winRate}</strong>
                  </div>
                </div>
              </div>

              {/* RANK 1 PODIUM (GOLD) */}
              <div className="order-1 md:order-2 glass-panel p-7 rounded-3xl border-2 border-amber-400 shadow-[0_0_50px_rgba(251,191,36,0.35)] relative text-center space-y-4 hover:-translate-y-2 transition-transform cursor-pointer scale-105" onClick={() => setSelectedPlayer(top3[0])}>
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-amber-500 border border-amber-300 text-slate-950 font-extrabold font-mono text-xs shadow-xl animate-pulse">
                  🥇 CHAMPION (RANK 1)
                </div>
                <Avatar size="xl" rank="radiant" status={top3[0].status} name={top3[0].username} className="mx-auto pt-3 ring-4 ring-amber-400/50" />
                <div>
                  <h3 className="text-xl font-black gradient-text-gold">{top3[0].username}</h3>
                  <span className="text-xs text-amber-300 font-mono font-bold">{top3[0].country}</span>
                </div>
                <Badge variant="amber" size="lg">RADIANT KING</Badge>
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-amber-400/30 font-mono text-xs">
                  <div>
                    <span className="text-[10px] text-txt-muted block">TOTAL XP</span>
                    <strong className="text-amber-400 text-sm">{top3[0].xp.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-txt-muted block">WIN RATE</span>
                    <strong className="text-emerald-400 text-sm">{top3[0].winRate}</strong>
                  </div>
                </div>
              </div>

              {/* RANK 3 PODIUM (BRONZE) */}
              <div className="order-3 glass-panel p-6 rounded-3xl border border-amber-700/40 shadow-[0_0_30px_rgba(180,83,9,0.2)] relative text-center space-y-3 hover:-translate-y-1 transition-transform cursor-pointer" onClick={() => setSelectedPlayer(top3[2])}>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-amber-900 border border-amber-700/60 text-amber-200 font-extrabold font-mono text-xs shadow-md">
                  🥉 RANK 3
                </div>
                <Avatar size="xl" rank="radiant" status={top3[2].status} name={top3[2].username} className="mx-auto pt-2" />
                <div>
                  <h3 className="text-lg font-extrabold text-txt-primary">{top3[2].username}</h3>
                  <span className="text-xs text-txt-muted font-mono">{top3[2].country}</span>
                </div>
                <Badge variant="purple" size="sm">Radiant Tier</Badge>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-xs">
                  <div>
                    <span className="text-[10px] text-txt-muted block">XP</span>
                    <strong className="text-brand-purple">{top3[2].xp.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-txt-muted block">WIN RATE</span>
                    <strong className="text-emerald-400">{top3[2].winRate}</strong>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* -------------------------------------------------- */}
          {/* LOGGED-IN PLAYER HIGHLIGHT CARD                    */}
          {/* -------------------------------------------------- */}
          {loggedInUser && (
            <div className="relative rounded-3xl p-0.5 bg-gradient-to-r from-brand-cyan to-brand-purple shadow-[0_0_30px_rgba(0,240,255,0.25)]">
              <div className="glass-panel rounded-[23px] p-5 bg-bg-surface/95 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar size="lg" rank="radiant" status="online" name={loggedInUser.username} />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-txt-primary">{loggedInUser.username}</h3>
                      <Badge variant="cyan" size="sm">YOUR RANK: #{loggedInUser.rank}</Badge>
                    </div>
                    <p className="text-xs text-txt-secondary font-mono mt-0.5">
                      {loggedInUser.xp.toLocaleString()} XP • {loggedInUser.winRate} Win Rate ({loggedInUser.streak}W Streak 🔥)
                    </p>
                  </div>
                </div>

                <div className="text-center sm:text-right font-mono space-y-1">
                  <p className="text-xs text-brand-cyan font-bold">1,550 XP needed to reach #13 MatrixMaster</p>
                  <div className="w-48 h-2 bg-surface-hover rounded-full overflow-hidden border border-slate-700/50">
                    <div className="w-[84%] h-full bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------- */}
          {/* FILTER & SEARCH CONTROLS BAR                       */}
          {/* -------------------------------------------------- */}
          <div className="glass-panel p-4 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Timeframe Pills */}
            <div className="flex items-center gap-1 bg-surface-hover/50 p-1.5 rounded-2xl border border-slate-800/60 w-full md:w-auto overflow-x-auto">
              {['Daily', 'Weekly', 'Monthly', 'All Time'].map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`
                    px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap
                    ${
                      timeframe === tf
                        ? 'bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 text-brand-cyan border border-brand-cyan/40 shadow-[0_0_12px_rgba(0,240,255,0.25)]'
                        : 'text-txt-secondary hover:text-txt-primary hover:bg-surface-hover/80'
                    }
                  `}
                >
                  {tf}
                </button>
              ))}
            </div>

            {/* Sort & Mobile Search */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <div className="flex items-center gap-2 text-xs font-mono text-txt-secondary">
                <ArrowUpDown className="w-4 h-4 text-brand-cyan" />
                <span>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-surface-hover text-txt-primary text-xs font-bold rounded-xl py-1.5 px-3 border border-slate-700/60 focus:outline-none focus:border-brand-cyan"
                >
                  <option value="xp">Highest XP</option>
                  <option value="wins">Highest Wins</option>
                  <option value="accuracy">Highest Accuracy</option>
                  <option value="battles">Most Battles</option>
                </select>
              </div>
            </div>

          </div>

          {/* -------------------------------------------------- */}
          {/* MAIN LEADERBOARD TABLE (DESKTOP) & CARDS (MOBILE)  */}
          {/* -------------------------------------------------- */}
          <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-xl">
            
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-hover/80 border-b border-white/10 text-txt-muted font-mono uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-4 px-4 text-center">Rank</th>
                    <th className="py-4 px-4">Player</th>
                    <th className="py-4 px-4">Country</th>
                    <th className="py-4 px-4">Level</th>
                    <th className="py-4 px-4">XP</th>
                    <th className="py-4 px-4">W / L</th>
                    <th className="py-4 px-4">Win Rate</th>
                    <th className="py-4 px-4">Accuracy</th>
                    <th className="py-4 px-4">Streak</th>
                    <th className="py-4 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  {filteredPlayers.map((player) => {
                    const isTop1 = player.rank === 1;
                    const isTop2 = player.rank === 2;
                    const isTop3 = player.rank === 3;
                    const isUserRow = player.isUser;

                    return (
                      <tr
                        key={player.rank}
                        onClick={() => setSelectedPlayer(player)}
                        className={`
                          transition-colors cursor-pointer hover:bg-brand-cyan/10
                          ${isUserRow ? 'bg-brand-cyan/15 font-bold border-l-4 border-brand-cyan' : 'hover:bg-surface-hover/60'}
                          ${isTop1 ? 'bg-amber-500/10' : ''}
                        `}
                      >
                        {/* Rank */}
                        <td className="py-3.5 px-4 text-center font-extrabold text-sm">
                          {isTop1 ? '🥇 #1' : isTop2 ? '🥈 #2' : isTop3 ? '🥉 #3' : `#${player.rank}`}
                        </td>

                        {/* Player Avatar & Username */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <Avatar size="sm" rank={player.rankTier} status={player.status} name={player.username} />
                            <div>
                              <span className={`font-bold text-xs block ${isUserRow ? 'text-brand-cyan' : 'text-txt-primary'}`}>
                                {player.username}
                              </span>
                              <span className="text-[10px] text-txt-muted">{player.favLanguage}</span>
                            </div>
                          </div>
                        </td>

                        {/* Country */}
                        <td className="py-3.5 px-4 text-txt-secondary font-sans font-medium">{player.country}</td>

                        {/* Level */}
                        <td className="py-3.5 px-4 font-bold text-txt-primary">Lvl {player.level}</td>

                        {/* XP */}
                        <td className="py-3.5 px-4 font-bold text-brand-cyan">{player.xp.toLocaleString()}</td>

                        {/* Wins / Losses */}
                        <td className="py-3.5 px-4">
                          <span className="text-emerald-400 font-bold">{player.wins}W</span>
                          <span className="text-txt-muted"> / </span>
                          <span className="text-rose-400">{player.losses}L</span>
                        </td>

                        {/* Win Rate */}
                        <td className="py-3.5 px-4 text-emerald-400 font-bold">{player.winRate}</td>

                        {/* Accuracy */}
                        <td className="py-3.5 px-4 text-purple-400 font-bold">{player.accuracy}</td>

                        {/* Streak */}
                        <td className="py-3.5 px-4 text-amber-400 font-bold">{player.streak} 🔥</td>

                        {/* Action Preview Trigger */}
                        <td className="py-3.5 px-4 text-right">
                          <span className="text-[11px] text-brand-cyan hover:underline">View →</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List View */}
            <div className="md:hidden divide-y divide-white/10">
              {filteredPlayers.map((player) => (
                <div
                  key={player.rank}
                  onClick={() => setSelectedPlayer(player)}
                  className={`p-4 space-y-3 cursor-pointer ${player.isUser ? 'bg-brand-cyan/15' : 'hover:bg-surface-hover/60'}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-extrabold text-sm font-mono text-brand-cyan">#{player.rank}</span>
                      <Avatar size="sm" rank={player.rankTier} status={player.status} name={player.username} />
                      <div>
                        <h4 className="text-xs font-bold text-txt-primary">{player.username}</h4>
                        <p className="text-[10px] text-txt-muted font-mono">{player.country}</p>
                      </div>
                    </div>

                    <Badge variant={player.rankTier === 'radiant' ? 'cyan' : 'purple'} size="sm">
                      Lvl {player.level}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center border-t border-white/5 pt-2">
                    <div>
                      <span className="text-[9px] text-txt-muted block">XP</span>
                      <strong className="text-brand-cyan">{player.xp.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-txt-muted block">WIN RATE</span>
                      <strong className="text-emerald-400">{player.winRate}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-txt-muted block">STREAK</span>
                      <strong className="text-amber-400">{player.streak}🔥</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* -------------------------------------------------- */}
          {/* RANK BADGES SHOWCASE                              */}
          {/* -------------------------------------------------- */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-txt-secondary font-mono">Arena Rank Tiers</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {rankTiersData.map((tier) => (
                <div
                  key={tier.name}
                  className={`p-3 rounded-2xl border text-center font-mono space-y-1 glass-panel hover:scale-105 transition-transform ${tier.border} ${tier.bg}`}
                >
                  <div className={`text-xs font-extrabold ${tier.color}`}>{tier.name}</div>
                  <div className="text-[10px] text-txt-muted">Tier Badge</div>
                </div>
              ))}
            </div>
          </section>

          {/* -------------------------------------------------- */}
          {/* GLOBAL STATISTICS COUNTER CARDS                    */}
          {/* -------------------------------------------------- */}
          <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center space-y-1">
              <Users className="w-5 h-5 text-brand-cyan mx-auto mb-1" />
              <div className="text-xl font-extrabold font-mono text-txt-primary">10,420</div>
              <p className="text-[10px] text-txt-muted uppercase font-mono">Total Players</p>
            </div>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center space-y-1">
              <Swords className="w-5 h-5 text-brand-purple mx-auto mb-1" />
              <div className="text-xl font-extrabold font-mono text-txt-primary">250,000+</div>
              <p className="text-[10px] text-txt-muted uppercase font-mono">Total Battles</p>
            </div>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center space-y-1">
              <Sparkles className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
              <div className="text-xl font-extrabold font-mono text-txt-primary">12.8M</div>
              <p className="text-[10px] text-txt-muted uppercase font-mono">XP Earned</p>
            </div>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center space-y-1">
              <Code className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <div className="text-xl font-extrabold font-mono text-txt-primary">500+</div>
              <p className="text-[10px] text-txt-muted uppercase font-mono">Questions</p>
            </div>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center space-y-1 col-span-2 lg:col-span-1">
              <Globe2 className="w-5 h-5 text-blue-400 mx-auto mb-1" />
              <div className="text-xl font-extrabold font-mono text-txt-primary">52</div>
              <p className="text-[10px] text-txt-muted uppercase font-mono">Countries</p>
            </div>
          </section>

        </main>

        {/* ---------------------------------------------------- */}
        {/* RIGHT SIDEBAR PANEL                                  */}
        {/* ---------------------------------------------------- */}
        <aside className="w-full lg:w-80 space-y-6 shrink-0">
          
          {/* Recent Top Achievements Ticker */}
          <div className="glass-panel p-5 rounded-3xl border border-brand-cyan/30 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-txt-primary font-mono">Recent Achievements</h4>
            </div>

            <div className="space-y-3">
              {mockRecentTopAchievements.map((ach) => (
                <div key={ach.id} className="p-3 rounded-2xl bg-surface-hover/50 border border-white/5 space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="font-bold text-brand-cyan">{ach.player}</span>
                    <span className="text-txt-muted">{ach.time}</span>
                  </div>
                  <p className="text-xs font-bold text-txt-primary">{ach.achievement}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Trending & Rising Players */}
          <div className="glass-panel p-5 rounded-3xl border border-purple-500/30 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <TrendingUp className="w-4 h-4 text-brand-purple" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-txt-primary font-mono">Fastest Rising Coders</h4>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar size="sm" rank="radiant" status="online" name="ZeroKool" />
                  <div>
                    <span className="text-xs font-bold text-txt-primary block">ZeroKool</span>
                    <span className="text-[10px] text-emerald-400 font-mono">+6 Ranks this week</span>
                  </div>
                </div>
                <Badge variant="cyan" size="sm">#5</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar size="sm" rank="grandmaster" status="online" name="AstroDev" />
                  <div>
                    <span className="text-xs font-bold text-txt-primary block">AstroDev</span>
                    <span className="text-[10px] text-emerald-400 font-mono">+4 Ranks this week</span>
                  </div>
                </div>
                <Badge variant="purple" size="sm">#7</Badge>
              </div>
            </div>
          </div>

          {/* Today's Leaderboard Challenge */}
          <div className="p-5 rounded-3xl bg-gradient-to-tr from-brand-cyan/15 to-brand-purple/15 border border-brand-cyan/40 space-y-3">
            <Badge variant="amber" size="sm" icon={Target}>TODAY'S CLIMB</Badge>
            <h4 className="text-sm font-bold text-txt-primary">Win 3 Radiant AI Duels</h4>
            <p className="text-xs text-txt-secondary leading-relaxed">
              Earn +500 Bonus Leaderboard Rating XP and unlock the Season 01 Golden Badge.
            </p>
            <Link to="/arena" className="block pt-1">
              <Button variant="cyan" size="sm" fullWidth icon={Swords}>
                Enter Arena
              </Button>
            </Link>
          </div>

        </aside>

      </div>

      {/* ---------------------------------------------------- */}
      {/* PLAYER PROFILE PREVIEW MODAL                         */}
      {/* ---------------------------------------------------- */}
      <Modal
        isOpen={Boolean(selectedPlayer)}
        onClose={() => setSelectedPlayer(null)}
        title={selectedPlayer ? `${selectedPlayer.username} Profile` : 'Player Preview'}
        subtitle="Season 01 Competitive Player Card"
        footer={
          <Button variant="cyan" onClick={() => setSelectedPlayer(null)}>
            Close Preview
          </Button>
        }
      >
        {selectedPlayer && (
          <div className="space-y-4 py-2">
            <div className="flex items-center gap-4">
              <Avatar size="xl" rank={selectedPlayer.rankTier} status={selectedPlayer.status} name={selectedPlayer.username} />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-txt-primary">{selectedPlayer.username}</h3>
                  <Badge variant="cyan" size="sm">Rank #{selectedPlayer.rank}</Badge>
                </div>
                <p className="text-xs text-txt-muted font-mono mt-0.5">{selectedPlayer.country} • Level {selectedPlayer.level}</p>
                <p className="text-xs text-brand-purple font-mono font-bold mt-1">Fav Language: {selectedPlayer.favLanguage}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-3 rounded-2xl bg-surface-hover/60 border border-white/10 font-mono text-center">
              <div>
                <span className="text-[10px] text-txt-muted block">TOTAL XP</span>
                <strong className="text-brand-cyan text-sm">{selectedPlayer.xp.toLocaleString()}</strong>
              </div>
              <div>
                <span className="text-[10px] text-txt-muted block">WIN RATE</span>
                <strong className="text-emerald-400 text-sm">{selectedPlayer.winRate}</strong>
              </div>
              <div>
                <span className="text-[10px] text-txt-muted block">BATTLES</span>
                <strong className="text-purple-400 text-sm">{selectedPlayer.totalBattles}</strong>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-hover/40 border border-white/5 space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-txt-muted">Highest Streak:</span>
                <span className="text-amber-400 font-bold">{selectedPlayer.highestCombo} Combo ({selectedPlayer.streak}W)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-txt-muted">Accuracy Rate:</span>
                <span className="text-emerald-400 font-bold">{selectedPlayer.accuracy}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-txt-muted">Achievements Unlocked:</span>
                <span className="text-brand-cyan font-bold">{selectedPlayer.achievements} Trophies</span>
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
}
