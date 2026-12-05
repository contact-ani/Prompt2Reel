# Mini Prompt-to-Video (API)

Express API (run with Node.js): topic -> Gemini script (4-5 scenes) -> Unsplash images -> voiceover (Gemini TTS) -> mp4 with caption track + transcript.

## Setup
Needs Node.js (v18+), ffmpeg. Copy `.env.example` to `.env` and fill in keys.

    npm install
    npm start

## Endpoints
- `POST /api/script` `{ "topic": "...", "length": 15 | 30 }` -> `{ scenes: [{ narration, keyword }] }`
- `POST /api/video` `{ "scenes": [...] }` (edited script) or `{ "topic", "length" }` (one shot) -> `{ videoUrl, scenes, transcript, srt }`
- `GET /videos/:id/video.mp4`

Example:

    curl -X POST localhost:3000/api/video -H 'content-type: application/json' \
      -d '{"topic":"demo reel of a butterfly","length":15}'

## Limitations
- Voiceover uses Gemini TTS (free tier rate limits). Captions are a soft subtitle track, not burned in.
