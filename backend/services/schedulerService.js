/**
 * Production Background Job Scheduler Service
 * Abstract scheduler behind a service layer.
 * Jobs: daily challenge reset, leaderboard reset, notification cleanup, cache cleanup, analytics aggregation.
 * Does NOT configure deployment-specific cron — only defines the job registry and executor.
 */
import logger from '../config/logger.js';
import { purgeExpiredEntries } from './cacheService.js';

// ──────────────────────────── Job Registry ────────────────────────────
const jobs = new Map();

/**
 * Register a job in the scheduler
 */
export const scheduleDailyJob = (jobName, cronExpressionOrInterval, jobFn) => {
  jobs.set(jobName, {
    name: jobName,
    schedule: cronExpressionOrInterval,
    handler: jobFn,
    active: true,
    lastRun: null,
    lastResult: null,
    runCount: 0,
  });
  logger.info(`[Scheduler] Job "${jobName}" registered (${cronExpressionOrInterval})`);
};

/**
 * Execute a specific job by name
 */
export const executeJob = async (jobName) => {
  const job = jobs.get(jobName);
  if (!job) {
    logger.warn(`[Scheduler] Job "${jobName}" not found`);
    return { success: false, error: 'Job not found' };
  }

  if (!job.active) {
    logger.warn(`[Scheduler] Job "${jobName}" is disabled`);
    return { success: false, error: 'Job is disabled' };
  }

  const startTime = Date.now();
  try {
    await job.handler();
    job.lastRun = new Date();
    job.lastResult = 'success';
    job.runCount += 1;
    const duration = Date.now() - startTime;
    logger.info(`[Scheduler] Job "${jobName}" completed successfully in ${duration}ms`);
    return { success: true, duration };
  } catch (error) {
    job.lastRun = new Date();
    job.lastResult = `error: ${error.message}`;
    logger.error(`[Scheduler] Job "${jobName}" failed: ${error.message}`);
    return { success: false, error: error.message };
  }
};

/**
 * Execute all registered jobs (for manual trigger or testing)
 */
export const executeAllJobs = async () => {
  const results = {};
  for (const [name] of jobs) {
    results[name] = await executeJob(name);
  }
  return results;
};

/**
 * Get status of all registered jobs
 */
export const getJobStatuses = () => {
  const statuses = [];
  for (const [name, job] of jobs) {
    statuses.push({
      name,
      schedule: job.schedule,
      active: job.active,
      lastRun: job.lastRun,
      lastResult: job.lastResult,
      runCount: job.runCount,
    });
  }
  return statuses;
};

/**
 * Enable or disable a job
 */
export const setJobActive = (jobName, active) => {
  const job = jobs.get(jobName);
  if (job) {
    job.active = active;
    logger.info(`[Scheduler] Job "${jobName}" ${active ? 'enabled' : 'disabled'}`);
  }
};

// ──────────────────────────── Built-in Job Handlers ────────────────────────────

/**
 * Daily Challenge Reset Job
 */
export const runDailyGeneratorJob = async () => {
  logger.info('[Scheduler] Executing Daily Challenge Generator Job...');
  try {
    const { generateDailyChallenges } = await import('./dailyChallengeService.js');
    await generateDailyChallenges();
    logger.info('[Scheduler] Daily Challenge Generation completed successfully.');
  } catch (error) {
    logger.error(`[Scheduler] Daily Challenge Generation failed: ${error.message}`);
    throw error;
  }
};

/**
 * Notification Cleanup Job — removes expired/deleted notifications older than 30 days
 */
export const runNotificationCleanup = async () => {
  logger.info('[Scheduler] Executing Notification Cleanup Job...');
  try {
    const { default: Notification } = await import('../models/Notification.js');
    const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const result = await Notification.deleteMany({
      $or: [
        { deletedAt: { $lte: cutoff } },
        { expiresAt: { $lte: new Date() } },
      ],
    });
    logger.info(`[Scheduler] Cleaned up ${result.deletedCount} expired notifications`);
  } catch (error) {
    logger.error(`[Scheduler] Notification Cleanup failed: ${error.message}`);
    throw error;
  }
};

/**
 * Cache Cleanup Job — purge expired entries
 */
export const runCacheCleanup = async () => {
  logger.info('[Scheduler] Executing Cache Cleanup Job...');
  const purgedCount = purgeExpiredEntries();
  logger.info(`[Scheduler] Purged ${purgedCount} expired cache entries`);
};

/**
 * Analytics Aggregation Job — pre-compute and cache analytics snapshot
 */
export const runAnalyticsAggregation = async () => {
  logger.info('[Scheduler] Executing Analytics Aggregation Job...');
  try {
    const { getAnalyticsSnapshot } = await import('./analyticsService.js');
    await getAnalyticsSnapshot();
    logger.info('[Scheduler] Analytics Aggregation completed successfully.');
  } catch (error) {
    logger.error(`[Scheduler] Analytics Aggregation failed: ${error.message}`);
    throw error;
  }
};

export default {
  scheduleDailyJob,
  executeJob,
  executeAllJobs,
  getJobStatuses,
  setJobActive,
  runDailyGeneratorJob,
  runNotificationCleanup,
  runCacheCleanup,
  runAnalyticsAggregation,
};
