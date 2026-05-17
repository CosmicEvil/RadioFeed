import { randomUUID } from 'crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import path from 'path';

const DATA_PATH = path.resolve('data', 'messages.json');

/**
 * In-memory message store backed by a JSON file.
 */
let messages = [];

// Load from disk on startup
function load() {
  if (existsSync(DATA_PATH)) {
    try {
      messages = JSON.parse(readFileSync(DATA_PATH, 'utf-8'));
    } catch {
      console.error('Failed to parse messages.json, starting fresh');
      messages = [];
    }
  }
}

function persist() {
  const dir = path.dirname(DATA_PATH);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(DATA_PATH, JSON.stringify(messages, null, 2));
}

load();

export function getAllMessages() {
  return messages;
}

export function createMessage({ listenerName, location, type, text, audioUrl }) {
  const message = {
    id: randomUUID(),
    listenerName,
    location: location || null,
    type,
    text: text || null,
    audioUrl: audioUrl || null,
    transcription: null,
    transcriptionStatus: type === 'audio' ? 'pending' : null,
    createdAt: new Date().toISOString(),
    pinned: false,
  };
  messages.unshift(message);
  persist();
  return message;
}

export function findMessageById(id) {
  return messages.find((m) => m.id === id);
}

export function updateMessage(id, updates) {
  const msg = findMessageById(id);
  if (!msg) return null;
  Object.assign(msg, updates);
  persist();
  return msg;
}
