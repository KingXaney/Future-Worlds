import { useState, useEffect } from 'react';

export default function LoadingAnimation({ scenario, elapsedSeconds }) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % scenario.loadingMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [scenario]);

  // Estimate progress (Marble 0.1-plus takes ~5 minutes)
  const maxTime = 360; // 6 minutes generous max
  const progress = Math.min((elapsedSeconds / maxTime) * 100, 95);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  return (
    <div
      className="loading-container"
      style={{
        '--scenario-color': scenario.color,
        '--scenario-rgb': scenario.colorRgb,
      }}
    >
      <div className="loading-globe">
        <div className="globe-ring" />
        <div className="globe-ring" />
        <div className="globe-ring" />
        <div className="globe-core">
          {scenario.icon}
        </div>
        <div className="globe-pulse" />
      </div>

      <div className="loading-text-group">
        <h2 className="loading-title">Generating Future World</h2>
        <p className="loading-message" key={messageIndex}>
          {scenario.loadingMessages[messageIndex]}
        </p>
        <div className="loading-progress-track">
          <div
            className="loading-progress-bar"
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, transparent, ${scenario.color})`,
            }}
          />
        </div>
        <p className="loading-elapsed">
          Elapsed: {formatTime(elapsedSeconds)} • High quality mode (~5 min)
        </p>
      </div>
    </div>
  );
}
