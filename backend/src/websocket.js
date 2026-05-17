import { WebSocketServer } from 'ws';
import { getAllMessages } from './store/messages.js';

let wss = null;

export function initWebSocket(server) {
  wss = new WebSocketServer({ server });

  wss.on('connection', (ws) => {
    ws.send(JSON.stringify({ type: 'initial_messages', messages: getAllMessages() }));
    ws.on('error', (err) => console.error('WebSocket error:', err.message));
  });

  return wss;
}

/**
 * Broadcast a message to all connected clients.
 */
export function broadcast(data) {
  if (!wss) return;
  const payload = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(payload);
    }
  });
}
