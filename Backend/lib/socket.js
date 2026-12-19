import jwt from 'jsonwebtoken';

export let io = null;

const userSocketMap = new Map();

export function attachSocketServer(socketServer) {
  io = socketServer;

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) throw new Error('Socket authentication required');

      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const userId = typeof payload === 'object' && payload?.id
        ? String(payload.id)
        : '';
      if (!userId) throw new Error('Socket token has no user ID');

      socket.data.userId = userId;
      next();
    } catch (error) {
      next(new Error('Socket authentication failed'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.data.userId;
    const sockets = userSocketMap.get(userId) || new Set();
    sockets.add(socket.id);
    userSocketMap.set(userId, sockets);
    socket.join(userId);
    io.emit('getOnlineUsers', [...userSocketMap.keys()]);

    socket.on('disconnect', () => {
      const activeSockets = userSocketMap.get(userId);
      activeSockets?.delete(socket.id);
      if (activeSockets?.size === 0) {
        userSocketMap.delete(userId);
      }
      io.emit('getOnlineUsers', [...userSocketMap.keys()]);
    });
  });
}

export function emitToUser(userId, event, payload) {
  io?.to(String(userId)).emit(event, payload);
}
