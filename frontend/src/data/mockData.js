export const mockUserData = {
  name: 'Vignesh',
  username: 'Vignesh_Dev',
  title: 'Radiant Code Architect',
  rank: 'radiant',
  level: 42,
  currentXP: 8450,
  maxXP: 10000,
  coins: 12450,
  battlePoints: 3820,
  streak: 7,
  globalRank: 14,
  avatarSrc: null,
};

export const mockUserStats = [
  { label: 'Total Battles', value: 248, icon: 'Swords', color: 'text-brand-cyan' },
  { label: 'Wins', value: 186, icon: 'Trophy', color: 'text-emerald-400' },
  { label: 'Losses', value: 62, icon: 'Shield', color: 'text-rose-400' },
  { label: 'Win Rate', value: '75%', icon: 'Zap', color: 'text-amber-400' },
  { label: 'Highest Combo', value: '12 Streak', icon: 'Flame', color: 'text-orange-400' },
  { label: 'Questions Solved', value: 312, icon: 'Code', color: 'text-purple-400' },
  { label: 'Avg Accuracy', value: '94%', icon: 'Target', color: 'text-brand-cyan' },
  { label: 'Total XP', value: '48.2k XP', icon: 'Sparkles', color: 'text-emerald-400' },
];

export const mockRecentMatches = [
  {
    id: 'm1',
    opponent: 'Claude 3.7 AI',
    opponentAvatar: null,
    opponentRank: 'radiant',
    difficulty: 'Hard',
    result: 'Victory',
    xpEarned: 250,
    bpEarned: 45,
    time: '2 mins ago',
    score: '100% (00:42.8s)',
  },
  {
    id: 'm2',
    opponent: 'GPT-4o Bot',
    opponentAvatar: null,
    opponentRank: 'grandmaster',
    difficulty: 'Radiant',
    result: 'Defeat',
    xpEarned: 50,
    bpEarned: 10,
    time: '1 hour ago',
    score: '85% (01:12.4s)',
  },
  {
    id: 'm3',
    opponent: 'DeepSeek-R1',
    opponentAvatar: null,
    opponentRank: 'diamond',
    difficulty: 'Hard',
    result: 'Victory',
    xpEarned: 300,
    bpEarned: 60,
    time: 'Yesterday',
    score: '100% (00:38.1s)',
  },
  {
    id: 'm4',
    opponent: 'Llama-3 70B',
    opponentAvatar: null,
    opponentRank: 'gold',
    difficulty: 'Medium',
    result: 'Victory',
    xpEarned: 180,
    bpEarned: 35,
    time: '2 days ago',
    score: '100% (00:55.2s)',
  },
];

export const mockDailyMissions = [
  {
    id: 'd1',
    title: 'Complete 3 Battles',
    progress: 3,
    total: 3,
    completed: true,
    reward: '+150 XP & 50 Gold',
  },
  {
    id: 'd2',
    title: 'Solve 10 Questions',
    progress: 7,
    total: 10,
    completed: false,
    reward: '+300 XP & 100 Gold',
  },
  {
    id: 'd3',
    title: 'Win 2 Matches',
    progress: 2,
    total: 2,
    completed: true,
    reward: '+200 XP & 20 BP',
  },
  {
    id: 'd4',
    title: 'Earn 500 XP',
    progress: 450,
    total: 500,
    completed: false,
    reward: '+250 XP & Radiant Box',
  },
];

export const mockAchievements = [
  {
    id: 'a1',
    title: 'First Victory',
    desc: 'Win your first AI coding battle',
    unlocked: true,
    icon: 'Trophy',
    category: 'Combat',
  },
  {
    id: 'a2',
    title: '100 Solved',
    desc: 'Solve 100 algorithmic challenges',
    unlocked: true,
    icon: 'Code',
    category: 'Mastery',
  },
  {
    id: 'a3',
    title: 'Win Streak Master',
    desc: 'Achieve a 10+ match win streak',
    unlocked: true,
    icon: 'Flame',
    category: 'Streak',
  },
  {
    id: 'a4',
    title: 'AI Challenger',
    desc: 'Defeat a Radiant-tier AI Opponent',
    unlocked: true,
    icon: 'Bot',
    category: 'Rank',
  },
  {
    id: 'a5',
    title: 'Master Coder',
    desc: 'Solve 500 challenges with 95%+ accuracy',
    unlocked: false,
    progress: '82 / 100',
    icon: 'Award',
    category: 'Legendary',
  },
];

export const mockDashboardNews = [
  {
    id: 'n1',
    title: 'Season 02 Radiant Tournament Announced',
    date: '2 hours ago',
    tag: 'ANNOUNCEMENT',
  },
  {
    id: 'n2',
    title: 'Claude 3.7 AI Model Integration Live in Battle Arena',
    date: '1 day ago',
    tag: 'UPDATE',
  },
];

export const mockUpcomingEvents = [
  {
    id: 'e1',
    title: '24h Cyber Hackathon Clash',
    time: 'Starts in 2d 14h',
    prize: '$5,000 Pool + Radiant Title',
  },
  {
    id: 'e2',
    title: 'Weekly 1v1 Sprint Championship',
    time: 'Sunday, 8:00 PM EST',
    prize: '5,000 BP Bonus',
  },
];
