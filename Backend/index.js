import path from "node:path";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { generateScript } from "./src/script.js";
import { findImage } from "./src/images.js";
import { renderVideo } from "./src/video.js";

dotenv.config({ path: path.resolve(import.meta.dirname, ".env") });

const PORT = Number(process.env.PORT) || 3000;
const OUTPUT_DIR = path.resolve(import.meta.dirname, "output");

const app = express();
app.use(cors());
app.use(express.json());

// serves finished videos: /videos/<id>/video.mp4
app.use("/videos", express.static(OUTPUT_DIR));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// Adds an Unsplash image to every scene
async function addImages(scenes) {
  const result = [];
  for (const scene of scenes) {
    const imageUrl = await findImage(scene.keyword);
    result.push({ ...scene, imageUrl });
  }
  return result;
}

// 1. topic -> script (scenes)
app.post("/api/script", async (req, res) => {
  const { topic, length } = req.body || {};
  if (!topic) return res.status(400).json({ error: "topic is required" });
  if (length !== 15 && length !== 30) {
    return res.status(400).json({ error: "length must be 15 or 30" });
  }
  try {
    const scenes = await generateScript(topic, length);
    res.json({ scenes });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 2. (edited) scenes -> video + transcript
// body: { scenes } OR { topic, length } to do everything in one call
app.post("/api/video", async (req, res) => {
  const body = req.body || {};
  console.log("body", body);
  try {
    let scenes = body.scenes;
    if (!scenes) {
      if (!body.topic) return res.status(400).json({ error: "send scenes or topic" });
      scenes = await generateScript(body.topic, body.length || 15);
    }
    if (!Array.isArray(scenes) || scenes.length === 0) {
      return res.status(400).json({ error: "scenes must be a non-empty array" });
    }
    const withImages = await addImages(scenes);
    const id = Date.now().toString();
    const { transcript, srt } = await renderVideo(id, withImages, OUTPUT_DIR);
    const host = req.get("host");
    const baseUrl = host ? `${req.protocol}://${host}` : `http://localhost:${PORT}`;
    res.json({
      videoUrl: `${baseUrl}/videos/${id}/video.mp4`,
      scenes: withImages,
      transcript,
      srt,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`API on http://localhost:${PORT}`);
});
