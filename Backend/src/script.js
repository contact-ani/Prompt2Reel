// Calls Gemini and returns 4-5 scenes: { narration, keyword }
export async function generateScript(topic, seconds) {
  const prompt = `Write a ${seconds}-second short video script about: "${topic}".
Split it into 4 or 5 scenes. Total narration must be about ${Math.round(seconds * 2.5)} words.
Each scene has "narration" (one spoken sentence) and "keyword" (1-3 words to search a stock photo).
Return JSON: {"scenes":[{"narration":"...","keyword":"..."}]}`;

  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    }
  );

  if (!res.ok) {
    throw new Error("Gemini failed: " + res.status + " " + (await res.text()));
  }

  const data = await res.json();
  const text = data.candidates[0].content.parts[0].text;
  const parsed = JSON.parse(text);
  // model sometimes returns a bare array instead of { scenes }
  const scenes = Array.isArray(parsed) ? parsed : parsed.scenes;

  if (!Array.isArray(scenes) || scenes.length === 0) {
    throw new Error("Gemini returned no scenes");
  }
  return scenes;
}
