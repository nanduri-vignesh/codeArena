/**
 * Real-Time Multiplayer Analytics Tracker
 */
const metrics = {
  activeMatches: 0,
  queuedPlayers: 0,
  totalMatchesPlayed: 0,
  disconnects: 0,
  reconnects: 0,
  forfeits: 0,
};

export const updateActiveMatchesCount = (count) => {
  metrics.activeMatches = Math.max(0, count);
};

export const updateQueuedPlayersCount = (count) => {
  metrics.queuedPlayers = Math.max(0, count);
};

export const recordMatchCompleted = () => {
  metrics.totalMatchesPlayed += 1;
};

export const recordPlayerDisconnected = () => {
  metrics.disconnects += 1;
};

export const recordPlayerReconnected = () => {
  metrics.reconnects += 1;
};

export const recordForfeit = () => {
  metrics.forfeits += 1;
};

export const getMultiplayerMetrics = () => {
  const reconnectSuccessRate =
    metrics.disconnects > 0
      ? `${((metrics.reconnects / metrics.disconnects) * 100).toFixed(1)}%`
      : '100.0%';

  return {
    ...metrics,
    reconnectSuccessRate,
  };
};

export default {
  updateActiveMatchesCount,
  updateQueuedPlayersCount,
  recordMatchCompleted,
  recordPlayerDisconnected,
  recordPlayerReconnected,
  recordForfeit,
  getMultiplayerMetrics,
};
