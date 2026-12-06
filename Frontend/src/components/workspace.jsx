import { Film, Image, AudioLines, Captions, Download } from "lucide-react";

function Workspace({
  generatedPrompt,
  scenes,
  video,
  isGeneratingScript,
  isRenderingVideo,
  onGenerateVideo,
}) {
  const status = isGeneratingScript
    ? "Writing your script..."
    : isRenderingVideo
      ? "Rendering your video..."
      : video
        ? "Video ready"
        : scenes.length
          ? "Script ready"
          : "Ready to create";

  const transcript = video?.transcript || [];
  const srt = video?.srt || "";

  return (
    <section className="workspace">
      <div className="workspace-header">
        <div>
          <span className="section-label">YOUR WORKSPACE</span>
          <h2>Video Studio</h2>
        </div>

        <span className="workspace-status">
          <span className="status-dot"></span>
          {status}
        </span>
      </div>

      {video ? (
        <div className="video-result">
          <video controls playsInline src={video.videoUrl}>
            Your browser does not support video playback.
          </video>
          <div className="video-actions">
            <a className="download-link" href={video.videoUrl} download>
              <Download size={16} />
              Download video
            </a>
            <a
              className="download-link"
              href={`data:text/plain;charset=utf-8,${encodeURIComponent(srt)}`}
              download="miniprompt2video-captions.srt"
            >
              <Captions size={16} />
              Download captions
            </a>
          </div>
          {transcript.length > 0 && (
            <div className="transcript">
              <h3>Transcript</h3>
              {transcript.map((line, index) => (
                <p key={`${line.start}-${index}`}>{line.text}</p>
              ))}
            </div>
          )}
        </div>
      ) : scenes.length ? (
        <div className="script-result">
          <div className="script-heading">
            <h3>Script for: {generatedPrompt}</h3>
            <p>Review the generated scenes, then render your video.</p>
          </div>
          <div className="scene-list">
            {scenes.map((scene, index) => (
              <article className="scene-card" key={`${scene.keyword}-${index}`}>
                {scene.imageUrl ? (
                  <img src={scene.imageUrl} alt={scene.keyword} />
                ) : (
                  <div className="scene-image-placeholder">
                    <Image size={20} />
                  </div>
                )}
                <div>
                  <span>SCENE {index + 1} · {scene.keyword}</span>
                  <p>{scene.narration}</p>
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="generate-button"
            disabled={isRenderingVideo || isGeneratingScript}
            onClick={() => onGenerateVideo(scenes)}
          >
            <Film size={18} />
            {isRenderingVideo ? "Rendering Video..." : "Generate Video"}
          </button>
        </div>
      ) : generatedPrompt ? (
        <div className="preview-placeholder">
          <div className="preview-icon">
            <Film size={32} />
          </div>

          <h3>{isGeneratingScript ? "Creating your script" : "Your idea is ready"}</h3>
          <p>{generatedPrompt}</p>
          {isGeneratingScript && <span className="coming-soon">This may take a few seconds</span>}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-illustration">
            <Film size={42} strokeWidth={1.2} />
            <div className="floating-icon image-float">
              <Image size={19} />
            </div>
            <div className="floating-icon audio-float">
              <AudioLines size={19} />
            </div>
            <div className="floating-icon caption-float">
              <Captions size={19} />
            </div>
          </div>

          <h3>Your creative canvas awaits</h3>

          <p>
            Enter a prompt above to start creating
            your first AI-powered video.
          </p>
        </div>
      )}

      <div className="workspace-bottom">
        <div>
          <Film size={17} />
          <span>Scenes</span>
        </div>
        <div>
          <AudioLines size={17} />
          <span>Voiceover</span>
        </div>
        <div>
          <Captions size={17} />
          <span>Captions</span>
        </div>
      </div>
    </section>
  );
}

export default Workspace;
