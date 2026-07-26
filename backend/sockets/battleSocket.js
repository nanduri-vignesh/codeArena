/**
 * Socket.IO Real-Time Battle Events Hub
 * Prepares handlers for real-time 1v1 multiplayer & AI battle updates.
 */
export const registerBattleSocketHandlers = (io, socket) => {
  // Event: Player joins a battle room
  socket.on('player:joined', ({ battleId, userId, username }) => {
    console.log(`🎮 Player ${username} (${userId}) joined battle room: ${battleId}`);
    socket.join(battleId);
    io.to(battleId).emit('player:joined', { userId, username, timestamp: new Date() });
  });

  // Event: Player leaves a battle room
  socket.on('player:left', ({ battleId, userId, username }) => {
    console.log(`🚪 Player ${username} left battle room: ${battleId}`);
    socket.leave(battleId);
    io.to(battleId).emit('player:left', { userId, username, timestamp: new Date() });
  });

  // Event: Battle Start Broadcast
  socket.on('battle:start', (data) => {
    const { battleId } = data;
    console.log(`⚔️ Realtime battle started: ${battleId}`);
    io.to(battleId).emit('battle:start', data);
  });

  // Event: Realtime Battle Score / State Update
  socket.on('battle:update', (data) => {
    const { battleId } = data;
    io.to(battleId).emit('battle:update', data);
  });

  // Event: Realtime Battle Ended
  socket.on('battle:end', (data) => {
    const { battleId } = data;
    console.log(`🏁 Realtime battle ended: ${battleId}`);
    io.to(battleId).emit('battle:end', data);
  });
};

export default registerBattleSocketHandlers;
