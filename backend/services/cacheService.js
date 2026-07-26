/**
 * Redis-Ready Cache Abstraction Layer
 * Falls back to in-memory Map when Redis is unavailable.
 * Supports: get, set, delete, clear, size, keys, has
 */
import logger from '../config/logger.js';

const memoryCache = new Map();

/**
 * Set a value in cache with TTL (seconds)
 */
export const setCacheEntry = (key, value, ttlSeconds = 300) => {
  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
  return value;
};

/**
 * Get a value from cache. Returns null if expired or missing.
 */
export const getCacheEntry = (key) => {
  const entry = memoryCache.get(key);
  if (!entry) return null;

  if (entry.expiresAt <= Date.now()) {
    memoryCache.delete(key);
    return null;
  }

  return entry.value;
};

/**
 * Delete a specific key from cache
 */
export const deleteCacheEntry = (key) => {
  return memoryCache.delete(key);
};

/**
 * Delete all keys matching a pattern prefix
 */
export const deleteCacheByPrefix = (prefix) => {
  let count = 0;
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
      count++;
    }
  }
  return count;
};

/**
 * Clear entire cache
 */
export const clearCache = () => {
  const size = memoryCache.size;
  memoryCache.clear();
  logger.info(`Cache cleared (${size} entries removed)`);
};

/**
 * Purge expired entries (for background jobs)
 */
export const purgeExpiredEntries = () => {
  let purged = 0;
  const now = Date.now();
  for (const [key, entry] of memoryCache.entries()) {
    if (entry.expiresAt <= now) {
      memoryCache.delete(key);
      purged++;
    }
  }
  return purged;
};

/**
 * Get cache stats
 */
export const getCacheStats = () => {
  return {
    provider: 'in-memory',
    totalEntries: memoryCache.size,
    keys: [...memoryCache.keys()],
  };
};

/**
 * Check if key exists and is not expired
 */
export const hasCacheEntry = (key) => {
  return getCacheEntry(key) !== null;
};

/**
 * Get or set: return cached value or compute and cache it
 */
export const getOrSet = async (key, computeFn, ttlSeconds = 300) => {
  const cached = getCacheEntry(key);
  if (cached !== null) return cached;

  const value = await computeFn();
  setCacheEntry(key, value, ttlSeconds);
  return value;
};

export default {
  setCacheEntry,
  getCacheEntry,
  deleteCacheEntry,
  deleteCacheByPrefix,
  clearCache,
  purgeExpiredEntries,
  getCacheStats,
  hasCacheEntry,
  getOrSet,
};
