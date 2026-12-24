import { io } from 'socket.io-client';
import { getToken } from './profile';

let socket;
export function connectSocket() {
  if (!socket) {
    socket = io('http://54.92.205.74:3001', { transports: ['websocket'], autoConnect: false });
    socket.on('connect', () => socket.emit('joinDuelsRoom'));
  }
  socket.auth = { token: getToken() };
  if (!socket.connected) socket.connect();
  return socket;
}
export function disconnectSocket() {
  socket?.disconnect();
}
