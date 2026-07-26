import mongoose from 'mongoose';

const battleSchema = new mongoose.Schema(
  {
    matchId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    opponentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    opponentType: {
      type: String,
      enum: ['AI', 'HUMAN'],
      default: 'AI',
    },
    gameMode: {
      type: String,
      enum: ['Practice', 'AI', 'Ranked', 'Multiplayer'],
      default: 'AI',
    },
    programmingLanguage: {
      type: String,
      default: 'javascript',
    },
    difficulty: {
      type: String,
      enum: ['EASY', 'MEDIUM', 'HARD', 'EXPERT', 'RADIANT'],
      default: 'MEDIUM',
    },
    status: {
      type: String,
      enum: ['Waiting', 'Active', 'Completed', 'Cancelled'],
      default: 'Active',
      index: true,
    },
    questions: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    currentQuestionIndex: {
      type: Number,
      default: 0,
    },

    // Performance metrics
    score: { type: Number, default: 0 },
    xpEarned: { type: Number, default: 0 },
    coinsEarned: { type: Number, default: 0 },
    accuracy: { type: Number, default: 0 },
    combo: { type: Number, default: 0 },
    longestCombo: { type: Number, default: 0 },
    hintsUsed: { type: Number, default: 0 },
    skippedQuestions: { type: Number, default: 0 },
    solvedQuestions: { type: Number, default: 0 },
    failedQuestions: { type: Number, default: 0 },
    totalTime: { type: Number, default: 0 }, // seconds

    startedAt: { type: Date, default: Date.now },
    finishedAt: { type: Date, default: null },

    winner: {
      type: String,
      enum: ['Player', 'Opponent', 'Draw', null],
      default: null,
    },
    result: {
      type: String,
      enum: ['Win', 'Loss', 'Draw', null],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const Battle = mongoose.model('Battle', battleSchema);
export default Battle;
