import mongoose from 'mongoose';

const rewardHistorySchema = new mongoose.Schema(
  {
    rewardId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    achievementId: {
      type: String,
      required: true,
      index: true,
    },
    rewardType: {
      type: String,
      enum: ['XP', 'Coins', 'Badge', 'Title'],
      required: true,
    },
    rewardValue: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    grantedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const RewardHistory = mongoose.model('RewardHistory', rewardHistorySchema);
export default RewardHistory;
