import { socketAuth } from '../middleware/socketAuth.js';
import multiplayerService from '../services/multiplayerService.js';

// Anti-Spam Rate Limiter per Socket (Max 20 events per second)
const socketRateLimits = new Map();

const isSocketRateLimited = (socketId) => {
  const now = Date.now();
  const timestamps = socketRateLimits.get(socketId) || [];
  const recent = timestamps.filter((t) => now - t < 1000);
  recent.push(now);
  socketRateLimits.set(socketId, recent);
  return recent.length > 20;
};

export const registerMultiplayerSocketHandlers = (io) => {
  const battleNamespace = io.of('/battle');

  // Protect /battle namespace with JWT auth middleware
  battleNamespace.use(socketAuth);

  battleNamespace.on('connection', (socket) => {
    const user = socket.user;
    console.log(`⚔️ Player connected to /battle namespace: ${user.username} (${socket.id})`);

    // Handle Player Reconnect
    multiplayerService.handlePlayerReconnect(user._id, socket.id).then((restoredMatch) => {
      if (restoredMatch) {
        socket.join(`room:${restoredMatch.roomId}`);
        socket.emit('player:reconnect', {
          matchId: restoredMatch.matchId,
          roomId: restoredMatch.roomId,
          status: restoredMatch.status,
          currentQuestionIndex: restoredMatch.currentQuestionIndex,
          question: restoredMatch.questions[restoredMatch.currentQuestionIndex],
          playerOneScore: restoredMatch.playerOneScore,
          playerTwoScore: restoredMatch.playerTwoScore,
        });
        battleNamespace.to(`room:${restoredMatch.roomId}`).emit('player:connect', {
          userId: user._id,
          username: user.username,
          status: 'RECONNECTED',
        });
      }
    });

    // 1. Matchmaking Events
    socket.on('matchmaking:join', async (payload = {}) => {
      if (isSocketRateLimited(socket.id)) return;

      try {
        const result = await multiplayerService.joinMatchmaking(user, socket.id, payload);

        if (result.status === 'MATCH_FOUND') {
          const match = result.match;
          socket.join(`room:${match.roomId}`);

          // Notify P1 & P2
          battleNamespace.to(`room:${match.roomId}`).emit('matchmaking:found', {
            matchId: match.matchId,
            roomId: match.roomId,
            gameMode: match.gameMode,
            difficulty: match.difficulty,
            language: match.programmingLanguage,
            playerOne: match.playerOne,
            playerTwo: match.playerTwo,
          });

          // Auto Start Match
          await multiplayerService.startMatch(match.roomId);
          battleNamespace.to(`room:${match.roomId}`).emit('battle:start', {
            matchId: match.matchId,
            roomId: match.roomId,
            firstQuestion: match.questions[0],
            totalQuestions: match.questions.length,
          });
        } else {
          socket.emit('matchmaking:queued', result);
        }
      } catch (err) {
        socket.emit('error', { message: err.message });
      }
    });

    socket.on('matchmaking:leave', () => {
      multiplayerService.leaveMatchmaking(user._id);
      socket.emit('matchmaking:left', { success: true });
    });

    // 2. Battle Actions
    socket.on('battle:submit', async (payload = {}) => {
      if (isSocketRateLimited(socket.id)) return;

      const { roomId, questionIndex, userCode } = payload;
      try {
        const result = await multiplayerService.submitAnswer(user._id, roomId, {
          questionIndex,
          answerText: userCode,
        });

        const match = result.match;

        // Broadcast Server-Authoritative Score Update
        battleNamespace.to(`room:${roomId}`).emit('battle:score', {
          userId: user._id,
          isCorrect: result.isCorrect,
          score: result.score,
          combo: result.combo,
          playerOneScore: match.playerOneScore,
          playerTwoScore: match.playerTwoScore,
          currentQuestionIndex: match.currentQuestionIndex,
        });

        // Check Match Finish
        if (match.status === 'COMPLETED') {
          battleNamespace.to(`room:${roomId}`).emit('battle:end', {
            matchId: match.matchId,
            winnerId: match.winner,
            playerOneScore: match.playerOneScore,
            playerTwoScore: match.playerTwoScore,
          });
        }
      } catch (err) {
        socket.emit('error', { message: err.message });
      }
    });

    socket.on('player:typing', ({ roomId, isTyping }) => {
      socket.to(`room:${roomId}`).emit('player:typing', {
        userId: user._id,
        username: user.username,
        isTyping,
      });
    });

    socket.on('player:forfeit', async ({ roomId }) => {
      try {
        const match = await multiplayerService.getMatchByRoomId(roomId);
        if (match) {
          const forfeited = await multiplayerService.forfeitMatch(match, user._id);
          battleNamespace.to(`room:${roomId}`).emit('battle:end', {
            matchId: forfeited.matchId,
            winnerId: forfeited.winner,
            status: 'FORFEITED',
          });
        }
      } catch (err) {
        socket.emit('error', { message: err.message });
      }
    });

    // 3. Disconnect Handling
    socket.on('disconnect', async () => {
      console.log(`🔌 Player disconnected from /battle namespace: ${user.username} (${socket.id})`);
      socketRateLimits.delete(socket.id);

      multiplayerService.leaveMatchmaking(user._id);
      await multiplayerService.handlePlayerDisconnect(user._id, socket.id);
    });
  });

  return battleNamespace;
};

export default registerMultiplayerSocketHandlers;
