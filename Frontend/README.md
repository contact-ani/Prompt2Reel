# MiniPrompt2Video

MiniPrompt2Video generates short video scripts with Gemini and renders vertical videos
with Unsplash imagery, Gemini voiceover, and an SRT caption track.

## Requirements

- Node.js 18 or newer
- FFmpeg and ffprobe available on `PATH`
- Gemini API key and Unsplash access key

Copy `../Backend/.env.example` to `../Backend/.env` and add your API keys. Do not put
backend keys in a frontend `.env` file.

## Run locally

From the `Frontend` directory, start the backend and frontend in separate terminals:

    npm run dev:server
    npm run dev

The backend listens on port 3000. Vite proxies `/api` and `/videos` requests to
it while the frontend is running.

## API

- `POST /api/script` with `{ "topic": "...", "length": 15 }` or length `30`
  returns generated scenes.
- `POST /api/video` with `{ "scenes": [...] }` renders the video and returns its
  URL, transcript, and SRT captions. It also accepts `{ "topic", "length" }` to
  generate and render in one request.
- `GET /videos/:id/video.mp4` serves a rendered video.
