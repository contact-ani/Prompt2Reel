import { execFile } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { textToSpeech } from "./tts.js";

const execFileAsync = promisify(execFile);
const DEFAULT_OUTPUT_DIR = path.resolve(import.meta.dirname, "..", "output");

function srtTime(sec) {
  const ms = Math.round(sec * 1000);
  const h = String(Math.floor(ms / 3600000)).padStart(2, "0");
  const m = String(Math.floor(ms / 60000) % 60).padStart(2, "0");
  const s = String(Math.floor(ms / 1000) % 60).padStart(2, "0");
  const rest = String(ms % 1000).padStart(3, "0");
  return `${h}:${m}:${s},${rest}`;
}

// Builds an mp4: each scene = image + voiceover (Gemini TTS), captions as subtitle track
export async function renderVideo(id, scenes, outputRoot = DEFAULT_OUTPUT_DIR) {
  const dir = path.join(outputRoot, id);
  await mkdir(dir, { recursive: true });

  const transcript = [];
  let start = 0;
  let clipList = "";

  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const img = path.join(dir, `img${i}.jpg`);
    const pcm = path.join(dir, `voice${i}.pcm`);
    const audio = path.join(dir, `voice${i}.wav`);
    const clip = path.join(dir, `clip${i}.mp4`);

    // image (fallback: black frame if no image found)
    if (scene.imageUrl) {
      const res = await fetch(scene.imageUrl);
      if (!res.ok) {
        throw new Error(`Failed to fetch image: ${res.status}`);
      }
      await writeFile(img, Buffer.from(await res.arrayBuffer()));
    } else {
      await execFileAsync("ffmpeg", [
        "-y",
        "-f", "lavfi",
        "-i", "color=black:s=1080x1920",
        "-frames:v", "1",
        img,
      ]);
    }

    // voiceover
    await textToSpeech(scene.narration, pcm);
    await execFileAsync("ffmpeg", [
      "-y",
      "-f", "s16le",
      "-ar", "24000",
      "-ac", "1",
      "-i", pcm,
      audio,
    ]);
    const { stdout } = await execFileAsync("ffprobe", [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "csv=p=0",
      audio,
    ]);
    const duration = Number(stdout.trim());

    // scene clip
    await execFileAsync("ffmpeg", [
      "-y",
      "-loop", "1",
      "-i", img,
      "-i", audio,
      "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,format=yuv420p",
      "-c:v", "libx264",
      "-tune", "stillimage",
      "-r", "25",
      "-c:a", "aac",
      "-ar", "44100",
      "-ac", "2",
      "-shortest",
      clip,
    ]);

    transcript.push({ start, end: start + duration, text: scene.narration });
    start += duration;
    clipList += `file 'clip${i}.mp4'\n`;
  }

  // captions file
  let srt = "";
  for (let i = 0; i < transcript.length; i++) {
    const t = transcript[i];
    srt += `${i + 1}\n${srtTime(t.start)} --> ${srtTime(t.end)}\n${t.text}\n\n`;
  }
  const srtPath = path.join(dir, "captions.srt");
  const clipsPath = path.join(dir, "clips.txt");
  const videoPath = path.join(dir, "video.mp4");

  await writeFile(srtPath, srt);
  await writeFile(clipsPath, clipList);

  // join clips + add soft subtitles
  await execFileAsync("ffmpeg", [
    "-y",
    "-f", "concat",
    "-safe", "0",
    "-i", clipsPath,
    "-i", srtPath,
    "-map", "0",
    "-map", "1",
    "-c", "copy",
    "-c:s", "mov_text",
    videoPath,
  ]);

  return { transcript, srt };
}
