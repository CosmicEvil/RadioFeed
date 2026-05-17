import { createReadStream } from 'fs';
import { OpenAI } from 'openai';
import config from '../config.js';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

/**
 * Transcribe an audio file using OpenAI Whisper API.
 * @param {string} filePath - Path to the audio file on disk (temp or local storage).
 * @returns {Promise<string>} Transcription text.
 */
export async function transcribeAudio(filePath) {
  const file = createReadStream(filePath);
  const response = await openai.audio.transcriptions.create({
    model: 'whisper-1',
    file,
    language: config.transcriptionLanguage,
  });
  return response.text;
}
