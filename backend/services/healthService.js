/**
 * Production Health Service
 * Returns comprehensive system diagnostics: MongoDB, Gemini AI, Socket.IO,
 * Memory, CPU, Uptime, Version, and individual service states.
 */
import os from 'os';
import mongoose from 'mongoose';
import { getDBStatus } from '../config/database.js';
import env from '../config/env.js';

export const getHealthMetrics = () => {
  const memory = process.memoryUsage();
  const formatMb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  const uptimeSec = process.uptime();
  const heapUsedPercent = ((memory.heapUsed / memory.heapTotal) * 100).toFixed(1);

  const dbStatus = getDBStatus();
  const mongoHealthy = dbStatus === 'connected';
  const geminiConfigured = !!(env.GEMINI_API_KEY && !env.GEMINI_API_KEY.includes('your_gemini_api_key'));

  // Determine overall status
  const overallStatus = mongoHealthy ? 'healthy' : 'degraded';

  return {
    status: overallStatus,
    serverTime: new Date().toISOString(),
    version: '1.0.0',
    environment: env.NODE_ENV,
    uptime: {
      seconds: Math.round(uptimeSec),
      formatted: formatUptime(uptimeSec),
    },
    services: {
      mongodb: {
        status: mongoHealthy ? 'up' : 'down',
        connectionState: dbStatus,
        host: mongoose.connection.host || 'N/A',
        name: mongoose.connection.name || 'N/A',
      },
      geminiAI: {
        status: geminiConfigured ? 'configured' : 'unconfigured',
        model: env.GEMINI_MODEL,
        fallbackModel: env.GEMINI_MODEL_FALLBACK,
      },
      socketIO: {
        status: 'up',
      },
    },
    memory: {
      rss: formatMb(memory.rss),
      heapTotal: formatMb(memory.heapTotal),
      heapUsed: formatMb(memory.heapUsed),
      heapUsedPercent: `${heapUsedPercent}%`,
      external: formatMb(memory.external),
      arrayBuffers: formatMb(memory.arrayBuffers || 0),
    },
    cpu: {
      usage: process.cpuUsage(),
      loadAverage: os.loadavg(),
      cores: os.cpus().length,
    },
    system: {
      platform: os.platform(),
      arch: os.arch(),
      totalMemory: formatMb(os.totalmem()),
      freeMemory: formatMb(os.freemem()),
      nodeVersion: process.version,
    },
  };
};

/**
 * Format uptime seconds to human-readable string
 */
function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  parts.push(`${secs}s`);
  return parts.join(' ');
}

export default { getHealthMetrics };
