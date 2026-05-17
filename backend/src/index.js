import { createServer } from 'http';
import app from './app.js';
import { initWebSocket } from './websocket.js';
import config from './config.js';

const server = createServer(app);
initWebSocket(server);

server.listen(config.port, () => {
  console.log(`🎙️  Radio Transcription API running on http://localhost:${config.port}`);
  console.log(`📡 WebSocket server on ws://localhost:${config.port}`);
  console.log(`🎧 DJ Dashboard: http://localhost:${config.port}/dashboard`);
  console.log(`📤 Submit Page: http://localhost:${config.port}/`);
  console.log(`💾 Storage driver: ${config.storageDriver}`);
});
