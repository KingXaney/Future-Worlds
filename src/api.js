const API_BASE = 'https://api.worldlabs.ai/marble/v1';
const API_KEY = import.meta.env.VITE_WORLDLABS_API_KEY;
const CACHE_KEY = 'futurescape_worlds';

const headers = {
  'Content-Type': 'application/json',
  'WLT-Api-Key': API_KEY,
};

/* ── Local Storage Cache ── */

/**
 * Get all cached worlds from localStorage.
 */
function getWorldCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Save a world to localStorage cache, keyed by scenario ID.
 */
export function saveWorldToCache(scenarioId, worldData) {
  try {
    const cache = getWorldCache();
    cache[scenarioId] = {
      world: worldData,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (e) {
    console.warn('Failed to cache world:', e);
  }
}

/**
 * Load a cached world for a scenario. Returns null if not cached.
 */
export function loadWorldFromCache(scenarioId) {
  const cache = getWorldCache();
  return cache[scenarioId]?.world ?? null;
}

/**
 * Clear a specific scenario from cache (for regeneration).
 */
export function clearWorldFromCache(scenarioId) {
  try {
    const cache = getWorldCache();
    delete cache[scenarioId];
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (e) {
    console.warn('Failed to clear cache:', e);
  }
}

/* ── API Functions ── */

/**
 * Generate a world using the Marble API with a text prompt.
 * Returns the operation object with operation_id for polling.
 */
export async function generateWorld(scenario) {
  const response = await fetch(`${API_BASE}/worlds:generate`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      display_name: `FutureScape: ${scenario.title} - Year 2100`,
      model: 'Marble 0.1-plus',
      world_prompt: {
        type: 'text',
        text_prompt: scenario.prompt,
      },
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`World generation failed (${response.status}): ${errorBody}`);
  }

  return response.json();
}

/**
 * Poll an operation until it completes.
 * Calls onProgress with each poll result.
 * Returns the final operation result when done.
 */
export async function pollOperation(operationId, onProgress, signal) {
  const POLL_INTERVAL = 5000; // 5 seconds

  while (true) {
    if (signal?.aborted) {
      throw new DOMException('Operation cancelled', 'AbortError');
    }

    const response = await fetch(`${API_BASE}/operations/${operationId}`, {
      headers,
      signal,
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Poll failed (${response.status}): ${errorBody}`);
    }

    const operation = await response.json();

    if (onProgress) {
      onProgress(operation);
    }

    if (operation.done) {
      if (operation.error) {
        throw new Error(`World generation error: ${operation.error}`);
      }
      return operation;
    }

    // Wait before next poll
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(resolve, POLL_INTERVAL);
      if (signal) {
        signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new DOMException('Operation cancelled', 'AbortError'));
        }, { once: true });
      }
    });
  }
}

/**
 * Get world details by ID.
 */
export async function getWorld(worldId) {
  const response = await fetch(`${API_BASE}/worlds/${worldId}`, {
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Get world failed (${response.status}): ${errorBody}`);
  }

  return response.json();
}
