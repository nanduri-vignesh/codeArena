import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    notificationId: {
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
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: [
        'Achievement',
        'Reward',
        'Battle',
        'Daily Challenge',
        'Leaderboard',
        'Rank Promotion',
        'System',
        'Admin',
        'Multiplayer',
        'Tournament',
      ],
      default: 'System',
      index: true,
    },
    category: {
      type: String,
      enum: ['Gameplay', 'Rewards', 'Social', 'System', 'Security', 'Admin'],
      default: 'Gameplay',
      index: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Normal', 'High', 'Critical'],
      default: 'Normal',
      index: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Delivered', 'Read', 'Expired'],
      default: 'Delivered',
      index: true,
    },
    groupId: {
      type: String,
      default: null,
    },
    icon: {
      type: String,
      default: 'bell',
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: {
      type: Date,
      default: null,
    },
    expiresAt: {
      type: Date,
      default: null,
      index: true,
    },
    deletedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

notificationSchema.index({ userId: 1, isRead: 1, deletedAt: 1 });
notificationSchema.index({ userId: 1, createdAt: -1 });

export const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
