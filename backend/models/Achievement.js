import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    achievementId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['OneTime', 'Repeatable', 'Seasonal', 'Event', 'Hidden'],
      default: 'OneTime',
      index: true,
    },
    category: {
      type: String,
      enum: [
        'First Victory',
        'Win Streak',
        'Total Wins',
        'Total Battles',
        'XP Milestones',
        'Rank Promotion',
        'Accuracy',
        'Speed',
        'Combo',
        'Programming Language Master',
        'Daily Login',
        'Daily Challenge',
        'Special Event',
        'Secret Achievement',
      ],
      default: 'Total Battles',
      index: true,
    },
    icon: {
      type: String,
      default: 'award',
    },
    rarity: {
      type: String,
      enum: ['Common', 'Rare', 'Epic', 'Legendary'],
      default: 'Common',
    },
    rewardXP: {
      type: Number,
      default: 0,
    },
    rewardCoins: {
      type: Number,
      default: 0,
    },
    rewardBadge: {
      type: String,
      default: '',
    },
    rewardTitle: {
      type: String,
      default: '',
    },
    conditions: {
      metric: { type: String, required: true },
      target: { type: Number, required: true },
    },
    prerequisites: {
      type: [String],
      default: [],
    },
    isHidden: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Achievement = mongoose.model('Achievement', achievementSchema);
export default Achievement;
