import { io } from 'socket.io-client';
import { getToken } from './profile';

let socket;
export function connectSocket() {
  const token = getToken();
  if (!socket) socket = io('http://54.92.205.74:3001', { transports: ['websocket'], auth: { token }, autoConnect: false });
  if (socket.auth?.token !== token && socket.connected) socket.disconnect();
  socket.auth = { token };
  if (!socket.connected) socket.connect();
  return socket;
}
export function disconnectSocket() { socket?.disconnect(); }
