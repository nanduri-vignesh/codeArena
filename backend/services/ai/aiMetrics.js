/**
 * In-Memory AI Service Performance & Reliability Metrics Tracker
 */
const metrics = {
  totalRequests: 0,
  successfulRequests: 0,
  failedRequests: 0,
  totalResponseTimeMs: 0,
  averageResponseTimeMs: 0,
  cacheHits: 0,
  cacheMisses: 0,
  fallbackCount: 0,
};

export const recordAIRequest = () => {
  metrics.totalRequests += 1;
};

export const recordAISuccess = (responseTimeMs) => {
  metrics.successfulRequests += 1;
  metrics.totalResponseTimeMs += responseTimeMs;
  metrics.averageResponseTimeMs = Math.round(
    metrics.totalResponseTimeMs / metrics.successfulRequests
  );
};

export const recordAIFailure = () => {
  metrics.failedRequests += 1;
};

export const recordCacheHit = () => {
  metrics.cacheHits += 1;
};

export const recordCacheMiss = () => {
  metrics.cacheMisses += 1;
};

export const recordFallback = () => {
  metrics.fallbackCount += 1;
};

export const getAIMetrics = () => {
  const totalCacheRequests = metrics.cacheHits + metrics.cacheMisses;
  const cacheHitRate =
    totalCacheRequests > 0
      ? `${((metrics.cacheHits / totalCacheRequests) * 100).toFixed(1)}%`
      : '0.0%';

  const fallbackRate =
    metrics.totalRequests > 0
      ? `${((metrics.fallbackCount / metrics.totalRequests) * 100).toFixed(1)}%`
      : '0.0%';

  return {
    ...metrics,
    cacheHitRate,
    fallbackRate,
  };
};

export default {
  recordAIRequest,
  recordAISuccess,
  recordAIFailure,
  recordCacheHit,
  recordCacheMiss,
  recordFallback,
  getAIMetrics,
};
