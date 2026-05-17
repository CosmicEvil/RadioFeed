# Radio Transcription PoC

Mini-applicatie voor audio-transcriptie van luisteraarsberichten naar de DJ.



## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env and add your OpenAI API key
   ```

3. **Run the server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Submit page (luisteraar): http://localhost:3000/
   - DJ Dashboard: http://localhost:3000/dashboard.html

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/messages` | Submit a message (multipart: `listenerName` + `text` or `audio` file) |
| GET | `/api/messages` | Get all messages |
| PATCH | `/api/messages/:id/pin` | Toggle pin on a message |
| WS | `/` | WebSocket connection for real-time updates |

## Tech Stack

- **Backend:** Node.js, Express, Multer, ws (WebSocket)
- **Transcription:** OpenAI Whisper API
- **Frontend:** Vue 3 (CDN), Tailwind CSS (CDN)

## Notes

- This is a PoC - data is stored in-memory (lost on restart)
- Production would use PostgreSQL + Redis queue + S3 storage
- File uploads are stored in `./uploads/` directory
- Whisper API limit is 25MB per file
