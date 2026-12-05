import { writeFile } from "node:fs/promises";

// Gemini text-to-speech. Saves raw PCM audio (24kHz, 16-bit, mono) to filePath.
export async function textToSpeech(text, filePath) {
  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } },
        },
      }),
    }
  );

  if (!res.ok) {
    throw new Error("Gemini TTS failed: " + res.status + " " + (await res.text()));
  }

  const data = await res.json();
  const base64Audio = data.candidates[0].content.parts[0].inlineData.data;
  await writeFile(filePath, Buffer.from(base64Audio, "base64"));
}
