# Prompt2Reel

**An AI-powered text-to-video generation platform**

Prompt2Reel is a web application that transforms text prompts into short vertical videos. It uses AI to generate video scripts, finds relevant images, creates voiceovers, and combines everything into an MP4 video with captions.

---

## 1. Setup Instructions

### Prerequisites

Make sure the following are installed:

- Node.js (20.11 or newer recommended)
- npm
- FFmpeg
- ffprobe
- Gemini API Key
- Unsplash Access Key

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Prompt2Reel
```

### Step 2: Configure Backend

Navigate to the Backend directory:

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder using `.env.example` as a reference.

Add your API credentials:

```env
GEMINI_API_KEY=your_gemini_api_key
UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

The backend uses port `3000` by default.

### Step 3: Configure Frontend

Open another terminal and navigate to the Frontend directory:

```bash
cd Frontend
npm install
```

### Step 4: Run the Application

Start the backend:

```bash
cd Backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd Frontend
npm run dev
```

Open the local development URL provided by Vite, usually:

```text
http://localhost:5173
```

The frontend automatically proxies API and video requests to the backend running on port 3000.

---

## 2. Tech Stack

### Frontend

- **React 19** – Building the user interface and reusable components.
- **Vite** – Frontend development server and build tool.
- **JavaScript (ES6+)** – Application logic and API communication.
- **CSS3** – Styling, layouts, animations, and responsive interface.
- **Lucide React** – Icons and interface elements.

### Backend

- **Node.js** – Backend runtime environment.
- **Express.js 5** – REST API and server-side request handling.
- **CORS** – Cross-origin resource sharing.
- **dotenv** – Environment variable management.

### AI & External APIs

- **Google Gemini 3.5 Flash Lite API** – Generates video scripts and scene narrations.
- **Google Gemini 2.5 Flash TTS API** – Converts scene narration into voiceovers.
- **Unsplash API** – Retrieves relevant images based on generated scene keywords.

### Video Processing

- **FFmpeg** – Combines images and audio into MP4 video clips.
- **ffprobe** – Calculates audio duration for synchronizing scenes and captions.
- **SRT** – Generates subtitle and caption data.

---

## 3. What Works

The following features are implemented in the current version:

### Frontend Features

- Minimal and modern user interface.
- Text prompt input with a 500-character limit.
- Video duration selection (15 or 30 seconds).
- AI script generation through the backend.
- Scene-by-scene script preview.
- Display of relevant scene images.
- Video generation and rendering interface.
- Video playback directly in the browser.
- Download generated MP4 videos.
- Download SRT caption files.
- Transcript display after video generation.
- Loading indicators and error messages.
- Navbar with branding and live date/time display.

### Backend Features

- REST API built with Express.js.
- Gemini-powered script generation.
- Automatic generation of 4–5 scenes.
- Automatic image retrieval through Unsplash.
- AI-powered text-to-speech generation.
- Individual scene video rendering.
- Automatic image and voiceover synchronization.
- Vertical video output in 1080 × 1920 resolution.
- Video encoding using H.264 and AAC.
- Automatic transcript generation.
- SRT caption generation.
- Combining individual clips into a final MP4 video.
- Static video file serving through the backend.

### Available API Endpoints

| Method | Endpoint | Function |
|---|---|---|
| GET | `/api/health` | Checks backend availability. |
| POST | `/api/script` | Generates an AI video script. |
| POST | `/api/video` | Generates and renders the final video. |
| GET | `/videos/:id/video.mp4` | Serves the generated video. |

---

## 4. Known Limitations

The current version has some limitations:

1. **Limited Video Duration:** Currently supports only 15-second and 30-second script generation through the frontend.

2. **Static Images:** Videos use still images rather than animated footage or AI-generated video clips.

3. **Image Availability:** Image selection depends on Unsplash search results. If no image is available, a black background is used as a fallback.

4. **Internet Dependency:** Gemini and Unsplash API services require an active internet connection.

5. **Rendering Time:** Video generation can take time because image retrieval, voice generation, and video rendering are processed sequentially.

6. **No User Authentication:** The application currently does not include user registration, login, or individual user accounts.

7. **No Database Integration:** Generated videos and related files are stored locally on the backend rather than in a database or cloud storage.

8. **Limited Customization:** Users cannot currently customize individual scene transitions, background music, voice styles, or video templates.

9. **API Dependencies:** Script generation, image retrieval, and voiceover generation depend on external API availability and valid API credentials.

10. **Basic Error Handling:** The application provides basic error messages, but advanced retry mechanisms and recovery systems are not implemented.

11. **Gemini API Usage Limit:** In the application I currently use a free-tier Gemini API key with a limited daily request quota (approximately 2–3 requests per day). As a result, repeated script or voice generation attempts have failed once the daily quota is exhausted.

---

## 5. AI Tools Used

### Google Gemini AI

Gemini is the primary AI technology used in Prompt2Reel.

**Gemini 3.5 Flash Lite**
- Generates scripts from user-provided topics.
- Divides scripts into individual scenes.
- Creates narration and relevant image-search keywords.

**Gemini 2.5 Flash TTS**
- Converts generated scene narration into speech.
- Produces audio files used in the final video.

### Unsplash API

- Retrieves relevant photographs for generated scenes.
- Provides visual content based on AI-generated keywords.

### ChatGPT

- Assisted with development guidance.
- Helped with debugging and implementation support.
- Assisted with documentation and project structuring.

---

## 6. Project Workflow

The application follows this workflow:

1. **User Input:** User enters a topic and selects the video duration.
2. **Script Generation:** Gemini generates a script containing 4–5 scenes.
3. **Image Retrieval:** Unsplash retrieves relevant images using scene keywords.
4. **Voice Generation:** Gemini TTS converts each scene's narration into audio.
5. **Video Rendering:** FFmpeg combines images and voiceovers into individual clips.
6. **Caption Generation:** The backend generates an SRT transcript with synchronized timestamps.
7. **Final Output:** Individual clips are combined into a vertical MP4 video.
8. **Download:** Users can preview and download the generated video and captions.

---

<<<<<<< HEAD
**Project Name:** Prompt2Reel  
=======
**Project Name:** Prompt2Reel 
>>>>>>> 6ed3563e26b8eac0c7d209e097efea7489ae3fe4
**Project Type:** AI-Powered Web Application  
**Architecture:** React Frontend + Node.js/Express Backend  
**Video Format:** MP4 (1080 × 1920)  
**Status:** Working Prototype
