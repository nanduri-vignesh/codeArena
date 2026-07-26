import mongoose from 'mongoose';

const dailyChallengeSchema = new mongoose.Schema(
  {
    challengeId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: [
        'Solve Questions',
        'Win Battles',
        'Maintain Win Streak',
        'Reach Accuracy Target',
        'Complete Ranked Battle',
        'Complete AI Battle',
        'Use Specific Programming Language',
        'Finish Within Time Limit',
        'No Hint Challenge',
        'No Skip Challenge',
      ],
      default: 'Solve Questions',
      index: true,
    },
    programmingLanguage: {
      type: String,
      default: 'all',
    },
    difficulty: {
      type: String,
      enum: ['EASY', 'MEDIUM', 'HARD'],
      default: 'MEDIUM',
    },
    objective: {
      type: String,
      enum: [
        'solve_questions',
        'win_battles',
        'win_streak',
        'accuracy',
        'ranked_battle',
        'ai_battle',
        'specific_language',
        'time_limit',
        'no_hints',
        'no_skips',
      ],
      required: true,
    },
    targetValue: {
      type: Number,
      required: true,
    },
    rewardXP: {
      type: Number,
      default: 200,
    },
    rewardCoins: {
      type: Number,
      default: 100,
    },
    rewardBadge: {
      type: String,
      default: '',
    },
    rewardTitle: {
      type: String,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    challengeDate: {
      type: Date,
      required: true,
      index: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const DailyChallenge = mongoose.model('DailyChallenge', dailyChallengeSchema);
export default DailyChallenge;
