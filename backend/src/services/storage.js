import { existsSync, mkdirSync, createReadStream } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import config from '../config.js';

// --- Local Storage Driver ---

class LocalStorage {
  constructor() {
    this.dir = path.resolve(config.uploadsDir);
    if (!existsSync(this.dir)) mkdirSync(this.dir, { recursive: true });
  }

  /**
   * Store a file locally and return its public URL path.
   */
  async store(file) {
    // Multer already saved the file to disk via diskStorage
    const publicPath = `/uploads/${file.filename}`;
    return {
      url: publicPath,
      localPath: file.path,
    };
  }

  getLocalDir() {
    return this.dir;
  }
}

// --- S3 Storage Driver ---

class S3Storage {
  constructor() {
    this.client = new S3Client({
      region: config.s3.region,
      endpoint: config.s3.endpoint,
      credentials: {
        accessKeyId: config.s3.accessKeyId,
        secretAccessKey: config.s3.secretAccessKey,
      },
      forcePathStyle: !!config.s3.endpoint, // for MinIO/custom endpoints
    });
    this.bucket = config.s3.bucket;
  }

  /**
   * Upload file to S3 and return its public URL.
   */
  async store(file) {
    const ext = path.extname(file.originalname);
    const key = `audio/${randomUUID()}${ext}`;

    const stream = createReadStream(file.path);

    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: stream,
        ContentType: file.mimetype,
      })
    );

    const url = config.publicUrl
      ? `${config.publicUrl}/${key}`
      : `https://${this.bucket}.s3.${config.s3.region}.amazonaws.com/${key}`;

    return {
      url,
      localPath: file.path, // temp file still available for transcription
    };
  }
}

// --- Factory ---

let instance = null;

export function getStorage() {
  if (!instance) {
    instance = config.storageDriver === 's3' ? new S3Storage() : new LocalStorage();
  }
  return instance;
}
