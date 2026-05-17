import multer from 'multer';
import path from 'path';
import { randomUUID } from 'crypto';
import { existsSync, mkdirSync } from 'fs';
import config from '../config.js';

const ALLOWED_EXTENSIONS = ['.mp3', '.wav', '.m4a', '.webm', '.ogg', '.mp4'];

export function createUpload() {
  // Always use disk storage (for temp files / local storage)
  const dir = path.resolve(config.uploadsDir);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  const storage = multer.diskStorage({
    destination: dir,
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${randomUUID()}${ext}`);
    },
  });

  return multer({
    storage,
    limits: { fileSize: 25 * 1024 * 1024 }, // 25MB (Whisper API limit)
    fileFilter: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      if (ALLOWED_EXTENSIONS.includes(ext)) {
        cb(null, true);
      } else {
        cb(new Error(`File type ${ext} not supported. Allowed: ${ALLOWED_EXTENSIONS.join(', ')}`));
      }
    },
  });
}
