import { useState } from "react";

import Navbar from "./components/navbar";
import PromptForm from "./components/promtform";
import Workspace from "./components/workspace";

import "./App.css";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

async function parseJsonResponse(response, fallbackMessage) {
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    throw new Error(data?.error || `${fallbackMessage} (${response.status})`);
  }
  if (!data) {
    throw new Error("Received an empty or invalid response from the backend");
  }
  return data;
}

function App() {
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [scenes, setScenes] = useState([]);
  const [video, setVideo] = useState(null);

  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [isRenderingVideo, setIsRenderingVideo] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (prompt, duration) => {
    setGeneratedPrompt(prompt);
    setScenes([]);
    setVideo(null);
    setError("");
    setIsGeneratingScript(true);

    try {
      const response = await fetch(`${API_BASE}/api/script`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: prompt,
          length: Number(duration),
        }),
      });

      const result = await parseJsonResponse(response, "Script generation failed");
      setScenes(result.scenes || []);
    } catch (requestError) {
      setError(
        requestError.message || "Could not reach the MiniPrompt2Video backend"
      );
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleGenerateVideo = async (selectedScenes) => {
    setError("");
    setIsRenderingVideo(true);

    try {
      const response = await fetch(`${API_BASE}/api/video`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ scenes: selectedScenes }),
      });

      const result = await parseJsonResponse(response, "Video generation failed");
      setScenes(result.scenes || selectedScenes);
      setVideo(result);
    } catch (requestError) {
      setError(requestError.message || "Video generation failed");
    } finally {
      setIsRenderingVideo(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <PromptForm
          onGenerate={handleGenerate}
          isGenerating={isGeneratingScript || isRenderingVideo}
          error={error}
        />

        <Workspace
          generatedPrompt={generatedPrompt}
          scenes={scenes}
          video={video}
          isGeneratingScript={isGeneratingScript}
          isRenderingVideo={isRenderingVideo}
          onGenerateVideo={handleGenerateVideo}
        />
      </main>

      <footer className="app-footer">
        <span>© 2026 MiniPrompt2Video</span>
        <span>Crafted for creative minds.</span>
      </footer>
    </div>
  );
}

export default App;
