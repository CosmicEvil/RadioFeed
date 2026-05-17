import { Router } from 'express';
import { createMessage, getAllMessages, findMessageById, updateMessage } from '../store/messages.js';
import { getStorage } from '../services/storage.js';
import { transcribeAudio } from '../services/transcription.js';
import { broadcast } from '../websocket.js';
import { createUpload } from '../middleware/upload.js';

const router = Router();
const upload = createUpload();

// POST /api/messages - Submit a new message (text or audio)
router.post('/', upload.single('audio'), async (req, res) => {
  try {
    const { listenerName, location, text } = req.body;

    if (!listenerName || (!text && !req.file)) {
      return res.status(400).json({ error: 'listenerName and either text or audio file required' });
    }

    let audioUrl = null;
    let localPath = null;

    // Upload file to storage (local or S3)
    if (req.file) {
      const storage = getStorage();
      const result = await storage.store(req.file);
      audioUrl = result.url;
      localPath = result.localPath;
    }

    const message = createMessage({
      listenerName,
      location,
      type: req.file ? 'audio' : 'text',
      text,
      audioUrl,
    });

    // Broadcast message immediately (transcription pending for audio)
    broadcast({ type: 'new_message', message });

    // Start transcription asynchronously for audio
    if (localPath) {
      transcribeAudio(localPath)
        .then((transcription) => {
          updateMessage(message.id, { transcription, transcriptionStatus: 'completed' });
          broadcast({ type: 'transcription_update', messageId: message.id, transcription });
        })
        .catch((err) => {
          console.error('Transcription failed:', err.message);
          updateMessage(message.id, { transcriptionStatus: 'failed' });
          broadcast({
            type: 'transcription_update',
            messageId: message.id,
            transcription: null,
            error: 'Transcription failed',
          });
        });
    }

    res.status(201).json({ success: true, message });
  } catch (err) {
    console.error('Error processing message:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/messages - Get all messages
router.get('/', (req, res) => {
  res.json({ messages: getAllMessages() });
});

// PATCH /api/messages/:id/pin - Toggle pin
router.patch('/:id/pin', (req, res) => {
  const msg = findMessageById(req.params.id);
  if (!msg) return res.status(404).json({ error: 'Message not found' });

  const updated = updateMessage(msg.id, { pinned: !msg.pinned });
  broadcast({ type: 'pin_update', messageId: updated.id, pinned: updated.pinned });
  res.json({ success: true, pinned: updated.pinned });
});

export default router;
