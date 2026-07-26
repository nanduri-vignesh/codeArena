import mongoose from 'mongoose';

const leaderboardSchema = new mongoose.Schema(
  {
    leaderboardId: {
      type: String,
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['Global', 'Daily', 'Weekly', 'Monthly', 'Seasonal'],
      default: 'Global',
      index: true,
    },
    seasonId: {
      type: String,
      default: null,
    },
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    username: {
      type: String,
      required: true,
      index: true,
    },
    avatar: {
      type: String,
      default: '',
    },
    level: {
      type: Number,
      default: 1,
    },
    rank: {
      type: String,
      default: 'Bronze',
    },

    // Metrics for sorting & ranking
    xp: { type: Number, default: 0, index: true },
    wins: { type: Number, default: 0, index: true },
    losses: { type: Number, default: 0 },
    winRate: { type: Number, default: 0, index: true },
    highestScore: { type: Number, default: 0, index: true },
    longestCombo: { type: Number, default: 0 },
    averageAccuracy: { type: Number, default: 0 },
    averageBattleTime: { type: Number, default: 0 },
    totalBattles: { type: Number, default: 0 },

    // Filterable fields
    country: { type: String, default: '' },
    favoriteProgrammingLanguage: { type: String, default: 'JavaScript' },
  },
  {
    timestamps: true,
  }
);

// Compound Indexes for High Performance Queries
leaderboardSchema.index({ type: 1, playerId: 1 }, { unique: true });
leaderboardSchema.index({ type: 1, xp: -1 });
leaderboardSchema.index({ type: 1, wins: -1 });
leaderboardSchema.index({ type: 1, winRate: -1 });
leaderboardSchema.index({ type: 1, highestScore: -1 });

export const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
export default Leaderboard;
