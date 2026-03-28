import { useState, useEffect, useRef, useCallback } from 'react';
import {
  generateWorld,
  pollOperation,
  saveWorldToCache,
  loadWorldFromCache,
  clearWorldFromCache,
} from '../api';
import LoadingAnimation from './LoadingAnimation';

export default function SimulationView({ scenario, onBack }) {
  const [state, setState] = useState('loading'); // loading | complete | error
  const [worldData, setWorldData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [wasCached, setWasCached] = useState(false);
  const abortRef = useRef(null);
  const timerRef = useRef(null);

  // Panorama drag state
  const panoRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [panoOffset, setPanoOffset] = useState({ x: 0, y: 0 });
  const [startOffset, setStartOffset] = useState({ x: 0, y: 0 });
  const [panoZoom, setPanoZoom] = useState(1);

  const startGeneration = useCallback(async (forceRegenerate = false) => {
    // Check cache first (unless forcing regeneration)
    if (!forceRegenerate) {
      const cached = loadWorldFromCache(scenario.id);
      if (cached) {
        console.log('Loaded world from cache for:', scenario.id);
        setWorldData(cached);
        setWasCached(true);
        setState('complete');
        return;
      }
    }

    setState('loading');
    setElapsedSeconds(0);
    setErrorMessage('');
    setWorldData(null);
    setWasCached(false);

    // Start elapsed timer
    timerRef.current = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // 1. Kick off world generation
      const operation = await generateWorld(scenario);
      const operationId = operation.operation_id;

      // 2. Poll until done
      const result = await pollOperation(
        operationId,
        (op) => {
          console.log('Poll status:', op.metadata?.progress?.status);
        },
        controller.signal
      );

      // 3. Extract world data and cache it
      const world = result.response;
      setWorldData(world);
      saveWorldToCache(scenario.id, world);
      setState('complete');
    } catch (err) {
      if (err.name === 'AbortError') return;
      console.error('Generation error:', err);
      setErrorMessage(err.message || 'An unexpected error occurred.');
      setState('error');
    } finally {
      clearInterval(timerRef.current);
    }
  }, [scenario]);

  useEffect(() => {
    startGeneration();

    return () => {
      if (abortRef.current) abortRef.current.abort();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startGeneration]);

  const handleRetry = () => {
    if (abortRef.current) abortRef.current.abort();
    if (timerRef.current) clearInterval(timerRef.current);
    startGeneration();
  };

  const handleRegenerate = () => {
    if (abortRef.current) abortRef.current.abort();
    if (timerRef.current) clearInterval(timerRef.current);
    clearWorldFromCache(scenario.id);
    setPanoOffset({ x: 0, y: 0 });
    setPanoZoom(1);
    startGeneration(true);
  };

  // Panorama drag handlers
  const handlePanoMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setStartOffset({ ...panoOffset });
  };

  const handlePanoMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setPanoOffset({
      x: startOffset.x + dx,
      y: startOffset.y + dy,
    });
  };

  const handlePanoMouseUp = () => {
    setIsDragging(false);
  };

  const handlePanoWheel = (e) => {
    e.preventDefault();
    setPanoZoom((prev) => {
      const next = prev + (e.deltaY > 0 ? -0.1 : 0.1);
      return Math.max(0.5, Math.min(3, next));
    });
  };

  // Touch handlers for mobile
  const handlePanoTouchStart = (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      setDragStart({ x: touch.clientX, y: touch.clientY });
      setStartOffset({ ...panoOffset });
    }
  };

  const handlePanoTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - dragStart.x;
    const dy = touch.clientY - dragStart.y;
    setPanoOffset({
      x: startOffset.x + dx,
      y: startOffset.y + dy,
    });
  };

  const handlePanoTouchEnd = () => {
    setIsDragging(false);
  };

  // Determine the panorama or thumbnail URL
  const panoUrl = worldData?.assets?.imagery?.pano_url;
  const thumbnailUrl = worldData?.assets?.thumbnail_url;
  const displayImageUrl = panoUrl || thumbnailUrl;

  return (
    <div
      className="simulation-view"
      style={{
        '--scenario-color': scenario.color,
        '--scenario-rgb': scenario.colorRgb,
      }}
    >
      {/* Header Bar */}
      <div className="sim-header">
        <div className="sim-header-left">
          <button className="back-button" onClick={onBack} id="back-button">
            ← Back
          </button>
          <div className="sim-title-group">
            <span className="sim-title-icon">{scenario.icon}</span>
            <h2 className="sim-title">{scenario.title} Scenario</h2>
          </div>
        </div>

        <div className="sim-header-right">
          {state === 'loading' && (
            <span className="sim-status-badge generating">
              <span className="status-dot" />
              Generating
            </span>
          )}
          {state === 'complete' && (
            <>
              {wasCached && (
                <span className="sim-status-badge cached">
                  <span className="status-dot" />
                  Cached
                </span>
              )}
              <span className="sim-status-badge complete">
                <span className="status-dot" />
                Ready
              </span>
            </>
          )}
          {state === 'error' && (
            <span className="sim-status-badge error">
              Error
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="sim-body">
        {state === 'loading' && (
          <LoadingAnimation
            scenario={scenario}
            elapsedSeconds={elapsedSeconds}
          />
        )}

        {state === 'complete' && worldData && (
          <div className="world-viewer">
            {/* Panorama Viewer */}
            <div
              className="pano-viewer-container"
              ref={panoRef}
              onMouseDown={handlePanoMouseDown}
              onMouseMove={handlePanoMouseMove}
              onMouseUp={handlePanoMouseUp}
              onMouseLeave={handlePanoMouseUp}
              onWheel={handlePanoWheel}
              onTouchStart={handlePanoTouchStart}
              onTouchMove={handlePanoTouchMove}
              onTouchEnd={handlePanoTouchEnd}
              style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
              {displayImageUrl ? (
                <img
                  className="pano-image"
                  src={displayImageUrl}
                  alt={`${scenario.title} future world panorama`}
                  draggable={false}
                  style={{
                    transform: `translate(${panoOffset.x}px, ${panoOffset.y}px) scale(${panoZoom})`,
                  }}
                />
              ) : (
                <div className="pano-fallback">
                  <span className="pano-fallback-icon">{scenario.icon}</span>
                  <p>World generated successfully</p>
                </div>
              )}

              {/* Overlay controls */}
              <div className="pano-overlay-top">
                <div className="pano-hint">
                  🖱️ Drag to pan · Scroll to zoom
                </div>
              </div>

              <div className="pano-overlay-bottom">
                <a
                  className="explore-3d-button"
                  href={worldData.world_marble_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    '--btn-color': scenario.color,
                    '--btn-rgb': scenario.colorRgb,
                  }}
                >
                  🌐 Explore in 3D
                </a>
                <button
                  className="regenerate-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRegenerate();
                  }}
                  style={{
                    '--btn-color': scenario.color,
                    '--btn-rgb': scenario.colorRgb,
                  }}
                >
                  🔄 Regenerate World
                </button>
              </div>
            </div>

            {/* Info Panel */}
            <aside className="info-panel">
              <div className="info-panel-section">
                <p className="info-panel-label">Scenario</p>
                <h3 className="info-panel-title">
                  {scenario.icon} {scenario.title}
                </h3>
                <p className="info-panel-subtitle">{scenario.subtitle}</p>
              </div>

              <hr className="info-panel-divider" />

              <div className="info-panel-section">
                <p className="info-panel-label">Description</p>
                <p className="info-panel-description">{scenario.description}</p>
              </div>

              <hr className="info-panel-divider" />

              <div className="info-panel-section">
                <p className="info-panel-label">Future Consequences</p>
                <ul className="consequences-list">
                  {scenario.consequences.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>

              <hr className="info-panel-divider" />

              <div className="info-panel-section">
                <p className="info-panel-label">Real-World Statistics</p>
                <div className="info-stats-grid">
                  {scenario.stats.map((stat, i) => (
                    <div className="info-stat-card" key={i}>
                      <div className="info-stat-value">{stat.value}</div>
                      <div className="info-stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {worldData.assets?.caption && (
                <>
                  <hr className="info-panel-divider" />
                  <div className="info-panel-section">
                    <p className="info-panel-label">AI World Description</p>
                    <p className="info-panel-description">
                      {worldData.assets.caption}
                    </p>
                  </div>
                </>
              )}

              <hr className="info-panel-divider" />

              <div className="info-panel-actions">
                <a
                  className="explore-link"
                  href={worldData.world_marble_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🌐 Open in Marble ↗
                </a>
                <button
                  className="explore-link regen-link"
                  onClick={handleRegenerate}
                >
                  🔄 Regenerate
                </button>
              </div>
            </aside>
          </div>
        )}

        {state === 'error' && (
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h3 className="error-title">Generation Failed</h3>
            <p className="error-message">{errorMessage}</p>
            <button
              className="retry-button"
              onClick={handleRetry}
              id="retry-button"
            >
              🔄 Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
