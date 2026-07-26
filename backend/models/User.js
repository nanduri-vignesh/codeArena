import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import ROLES from '../constants/roles.js';

const battleRecordSchema = new mongoose.Schema(
  {
    matchId: { type: String, required: true },
    gameMode: {
      type: String,
      enum: ['Practice', 'Ranked', 'AI', 'Multiplayer'],
      default: 'AI',
    },
    opponentType: {
      type: String,
      enum: ['AI', 'Human'],
      default: 'AI',
    },
    opponentId: { type: String, default: null },
    opponentName: { type: String, default: 'AI Bot' },
    questionCount: { type: Number, default: 0 },
    solvedQuestions: { type: Number, default: 0 },
    failedQuestions: { type: Number, default: 0 },
    skippedQuestions: { type: Number, default: 0 },
    hintsUsed: { type: Number, default: 0 },
    programmingLanguage: { type: String, default: 'javascript' },
    difficulty: {
      type: String,
      enum: ['EASY', 'MEDIUM', 'HARD', 'EXPERT', 'RADIANT'],
      default: 'MEDIUM',
    },
    score: { type: Number, default: 0 },
    accuracy: { type: Number, default: 0 },
    xpEarned: { type: Number, default: 0 },
    coinsEarned: { type: Number, default: 0 },
    timeTaken: { type: Number, default: 0 }, // seconds
    combo: { type: Number, default: 0 },
    longestCombo: { type: Number, default: 0 },
    result: {
      type: String,
      enum: ['Victory', 'Defeat', 'Draw'],
      required: true,
    },
    startedAt: { type: Date, default: Date.now },
    finishedAt: { type: Date, default: Date.now },
  },
  { _id: true, timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      minlength: [3, 'Username must be at least 3 characters'],
      maxlength: [30, 'Username cannot exceed 30 characters'],
      index: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false,
    },
    avatar: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
      maxlength: [250, 'Bio cannot exceed 250 characters'],
    },
    country: {
      type: String,
      default: '',
    },
    favoriteProgrammingLanguage: {
      type: String,
      default: 'JavaScript',
    },

    // Game Statistics
    level: { type: Number, default: 1 },
    xp: { type: Number, default: 0 },
    coins: { type: Number, default: 100 },
    rank: {
      type: String,
      enum: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Grandmaster', 'Radiant'],
      default: 'Bronze',
    },
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
    draws: { type: Number, default: 0 },
    totalBattles: { type: Number, default: 0 },
    totalMatches: { type: Number, default: 0 },
    rankedMatches: { type: Number, default: 0 },
    aiMatches: { type: Number, default: 0 },
    multiplayerMatches: { type: Number, default: 0 },
    winRate: { type: Number, default: 0 }, // percentage 0-100
    currentStreak: { type: Number, default: 0 },
    highestStreak: { type: Number, default: 0 },
    longestCombo: { type: Number, default: 0 },
    averageAccuracy: { type: Number, default: 0 },
    averageResponseTime: { type: Number, default: 0 },
    highestScore: { type: Number, default: 0 },
    totalQuestionsSolved: { type: Number, default: 0 },
    totalQuestionsSkipped: { type: Number, default: 0 },
    totalHintsUsed: { type: Number, default: 0 },

    // Progression Collections & Inventory
    achievements: { type: [mongoose.Schema.Types.Mixed], default: [] },
    badges: { type: [String], default: [] },
    unlockedTitles: { type: [String], default: ['Novice Coder'] },
    ownedBadges: { type: [String], default: [] },
    ownedTitles: { type: [String], default: ['Novice Coder'] },
    ownedThemes: { type: [String], default: ['Cyberpunk Cyan & Purple'] },
    ownedAvatars: { type: [String], default: [] },

    dailyChallengeProgress: {
      completedCount: { type: Number, default: 0 },
      lastReset: { type: Date, default: Date.now },
    },

    // Notification Preferences Schema
    notificationPreferences: {
      enableAchievements: { type: Boolean, default: true },
      enableRewards: { type: Boolean, default: true },
      enableBattles: { type: Boolean, default: true },
      enableDailyChallenges: { type: Boolean, default: true },
      enableLeaderboards: { type: Boolean, default: true },
      enableSystem: { type: Boolean, default: true },
      enableEmail: { type: Boolean, default: true },
      enablePush: { type: Boolean, default: true },
    },

    // Battle History Timeline
    battleHistory: { type: [battleRecordSchema], default: [] },

    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.USER,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    refreshToken: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving if modified
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Sanitize JSON output to never expose password or refresh token
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    delete ret.refreshToken;
    delete ret.__v;
    return ret;
  },
});

export const User = mongoose.model('User', userSchema);
export default User;
