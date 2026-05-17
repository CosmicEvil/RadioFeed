import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import config from './config.js';
import messagesRouter from './routes/messages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..', '..');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files (local storage)
if (config.storageDriver === 'local') {
  app.use('/uploads', express.static(path.resolve(config.uploadsDir)));
}

// API routes
app.use('/api/messages', messagesRouter);

// Multer error handling
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

// Serve Vue frontend build
const distPath = path.join(rootDir, 'frontend', 'dist');
app.use(express.static(distPath));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

export default app;
