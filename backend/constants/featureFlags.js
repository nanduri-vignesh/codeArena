/**
 * Centralized Feature Flags & System Configuration
 * Toggle future features without code changes.
 * Reads from environment variables with sensible defaults.
 */
import env from '../config/env.js';

export const FEATURE_FLAGS = {
  // Currently active features
  ADMIN_PANEL: env.FEATURE_ADMIN_PANEL,
  ANALYTICS: env.FEATURE_ANALYTICS,
  STORAGE: env.FEATURE_STORAGE,

  // Future features — all default to false
  TOURNAMENTS: process.env.FEATURE_TOURNAMENTS === 'true',
  SEASONAL_RANKING: process.env.FEATURE_SEASONAL_RANKING === 'true',
  TEAM_BATTLES: process.env.FEATURE_TEAM_BATTLES === 'true',
  FRIENDS_SYSTEM: process.env.FEATURE_FRIENDS_SYSTEM === 'true',
  GUILDS: process.env.FEATURE_GUILDS === 'true',
  MARKETPLACE: process.env.FEATURE_MARKETPLACE === 'true',
  PAYMENTS: process.env.FEATURE_PAYMENTS === 'true',
  PREMIUM_SUBSCRIPTION: process.env.FEATURE_PREMIUM_SUBSCRIPTION === 'true',
  REPLAY_SYSTEM: process.env.FEATURE_REPLAY_SYSTEM === 'true',
  AI_CODE_EVALUATION: process.env.FEATURE_AI_CODE_EVALUATION === 'true',
  AI_INTERVIEW_MODE: process.env.FEATURE_AI_INTERVIEW_MODE === 'true',
  WEB_PUSH: process.env.FEATURE_WEB_PUSH === 'true',
  EMAIL_NOTIFICATIONS: process.env.FEATURE_EMAIL_NOTIFICATIONS === 'true',
  PUSH_NOTIFICATIONS: process.env.FEATURE_PUSH_NOTIFICATIONS === 'true',
  MULTI_LANGUAGE_UI: process.env.FEATURE_MULTI_LANGUAGE_UI === 'true',
};

export const SYSTEM_CONFIG = {
  // Cache configuration
  CACHE_DEFAULT_TTL: parseInt(process.env.CACHE_DEFAULT_TTL || '300', 10),
  CACHE_MAX_ENTRIES: parseInt(process.env.CACHE_MAX_ENTRIES || '1000', 10),

  // Rate limiting
  RATE_LIMIT_WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
  RATE_LIMIT_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '200', 10),

  // Pagination defaults
  PAGINATION_DEFAULT_PAGE: 1,
  PAGINATION_DEFAULT_LIMIT: 20,
  PAGINATION_MAX_LIMIT: 100,

  // Socket.IO
  SOCKET_PING_TIMEOUT: parseInt(process.env.SOCKET_PING_TIMEOUT || '60000', 10),
  SOCKET_PING_INTERVAL: parseInt(process.env.SOCKET_PING_INTERVAL || '25000', 10),

  // Battle
  BATTLE_QUESTION_COUNT: parseInt(process.env.BATTLE_QUESTION_COUNT || '10', 10),
  BATTLE_TIME_LIMIT_SECONDS: parseInt(process.env.BATTLE_TIME_LIMIT_SECONDS || '300', 10),

  // Multiplayer
  MATCHMAKING_EXPAND_TIMEOUT_MS: parseInt(process.env.MATCHMAKING_EXPAND_TIMEOUT_MS || '15000', 10),
  RECONNECT_TIMEOUT_MS: parseInt(process.env.RECONNECT_TIMEOUT_MS || '30000', 10),

  // Background jobs
  NOTIFICATION_CLEANUP_DAYS: parseInt(process.env.NOTIFICATION_CLEANUP_DAYS || '30', 10),

  // AI
  AI_TIMEOUT_MS: parseInt(process.env.AI_TIMEOUT_MS || '8000', 10),
  AI_MAX_RETRIES: parseInt(process.env.AI_MAX_RETRIES || '3', 10),

  // Security
  BCRYPT_SALT_ROUNDS: parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10),
};

export const DIFFICULTY_LEVELS = ['EASY', 'MEDIUM', 'HARD', 'EXPERT', 'RADIANT'];

export const PROGRAMMING_LANGUAGES = [
  'javascript', 'typescript', 'python', 'java', 'c', 'cpp',
  'csharp', 'go', 'rust', 'ruby', 'swift', 'kotlin', 'php',
];

export const GAME_MODES = ['Practice', 'AI', 'Ranked', 'Multiplayer', 'Casual', 'Private'];

export const RANK_TIERS = [
  'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Grandmaster', 'Radiant',
];

export default FEATURE_FLAGS;
