
import { useState } from "react";
import { Sparkles, Clock, ArrowUpRight } from "lucide-react";

function PromptForm({ onGenerate, isGenerating, error }) {
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState(15);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prompt.trim()) return;

    onGenerate(prompt, duration);
  };

  return (
    <form className="prompt-card" onSubmit={handleSubmit}>
      <div className="section-label">
        <Sparkles size={16} />
        <span>CREATE YOUR VIDEO</span>
      </div>

      <h1>
        Turn your ideas into
        <span className="gradient-text"> videos.</span>
      </h1>

      <p className="subtitle">
        Describe your idea and let AI transform it into
        an engaging video story.
      </p>

      <label className="input-label" htmlFor="video-prompt">
        YOUR VIDEO IDEA
      </label>

      <textarea
        id="video-prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Example: 5 fascinating facts about the universe..."
        maxLength={500}
        rows={4}
      />

      <div className="prompt-footer">
  <span>{prompt.length}/500 characters</span>
  <span>Be creative ✨</span>
</div>

{/* EXAMPLE PROMPTS */}

      <div className="duration-section">
        <div className="duration-heading">
          <span>
            <Clock size={16} />
            Video duration
          </span>
          <span className="duration-note">Choose your length</span>
        </div>

        <div className="duration-options">
          {[15, 30].map((time) => (
            <button
              type="button"
              key={time}
              className={`duration-button ${
                duration === time ? "active" : ""
              }`}
              onClick={() => setDuration(time)}
            >
              {time} Seconds
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="generate-button"
        disabled={!prompt.trim() || isGenerating}
      >
        <Sparkles size={18} />
        {isGenerating ? "Generating Script..." : "Generate Script"}
        <ArrowUpRight size={18} />
      </button>

      {error && <p className="error-message" role="alert">{error}</p>}

      <p className="privacy-note">
        <span>✦</span> Powered by AI · Your creativity, our technology
      </p>
    </form>
  );
}

export default PromptForm;
