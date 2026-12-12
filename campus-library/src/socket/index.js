import { Server } from 'socket.io';

export function attachSocket(server, clientUrl) {
  const io = new Server(server, { cors: { origin: clientUrl } });
  io.on('connection', socket => {
    socket.emit('system:hello', { message: 'Connected to Campus Library updates.' });
  });
  return io;
}
