import mongoose from 'mongoose';

const playerSnapshotSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
      default: '',
    },
    rank: {
      type: String,
      default: 'Bronze',
    },
    socketId: {
      type: String,
      default: '',
    },
    ready: {
      type: Boolean,
      default: false,
    },
    score: {
      type: Number,
      default: 0,
    },
    accuracy: {
      type: Number,
      default: 0,
    },
    timeTaken: {
      type: Number,
      default: 0,
    },
    combo: {
      type: Number,
      default: 0,
    },
    longestCombo: {
      type: Number,
      default: 0,
    },
    solvedQuestions: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['CONNECTED', 'DISCONNECTED', 'FORFEITED'],
      default: 'CONNECTED',
    },
  },
  { _id: false }
);

const multiplayerMatchSchema = new mongoose.Schema(
  {
    matchId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    roomId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    gameMode: {
      type: String,
      enum: ['Ranked', 'Casual', 'Private', 'Practice'],
      default: 'Ranked',
      index: true,
    },
    playerOne: {
      type: playerSnapshotSchema,
      required: true,
    },
    playerTwo: {
      type: playerSnapshotSchema,
      default: null,
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    status: {
      type: String,
      enum: ['SEARCHING', 'WAITING', 'READY', 'STARTING', 'IN_PROGRESS', 'COMPLETED', 'FORFEITED', 'CANCELLED'],
      default: 'SEARCHING',
      index: true,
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
    questions: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    currentQuestionIndex: {
      type: Number,
      default: 0,
    },
    playerOneScore: { type: Number, default: 0 },
    playerTwoScore: { type: Number, default: 0 },
    playerOneAccuracy: { type: Number, default: 0 },
    playerTwoAccuracy: { type: Number, default: 0 },
    playerOneTime: { type: Number, default: 0 },
    playerTwoTime: { type: Number, default: 0 },
    startedAt: { type: Date, default: null },
    finishedAt: { type: Date, default: null },
    disconnectedPlayers: {
      type: [mongoose.Schema.Types.ObjectId],
      default: [],
    },
    reconnectTimeout: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const MultiplayerMatch = mongoose.model('MultiplayerMatch', multiplayerMatchSchema);
export default MultiplayerMatch;
