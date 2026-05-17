import 'dotenv/config';

const config = {
  port: parseInt(process.env.PORT || '3000', 10),

  // OpenAI / Whisper
  openaiApiKey: process.env.OPENAI_API_KEY,
  transcriptionLanguage: process.env.TRANSCRIPTION_LANGUAGE || 'nl',

  // Storage: 'local' or 's3'
  storageDriver: process.env.STORAGE_DRIVER || 'local',

  // Local storage
  uploadsDir: process.env.UPLOADS_DIR || 'uploads',

  // S3-compatible storage
  s3: {
    bucket: process.env.S3_BUCKET || '',
    region: process.env.S3_REGION || 'eu-west-1',
    endpoint: process.env.S3_ENDPOINT || undefined,
    accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
  },

  // Public URL prefix for uploaded files
  publicUrl: process.env.PUBLIC_URL || '',
};

export default config;
