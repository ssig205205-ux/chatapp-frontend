import { io } from "socket.io-client";

export const socket = io(`${import.meta.env.VITE_SOCKET_URL}`, {
  withCredentials: true,
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
});