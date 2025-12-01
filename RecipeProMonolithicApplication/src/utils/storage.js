//
// Safe localStorage helpers with versioned keys and JSON parsing
//

const safeParse = (text, fallback) => {
  try {
    const parsed = JSON.parse(text);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

// PUBLIC_INTERFACE
export function loadFromStorage(key, defaultValue) {
  /** Safely loads JSON from localStorage; returns defaultValue on failure. */
  if (typeof window === 'undefined') return defaultValue;
  const raw = window.localStorage.getItem(key);
  if (!raw) return defaultValue;
  return safeParse(raw, defaultValue);
}

// PUBLIC_INTERFACE
export function saveToStorage(key, value) {
  /** Safely saves JSON to localStorage; no-ops on failure. */
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or serialization errors for resilience
  }
}

// PUBLIC_INTERFACE
export function removeFromStorage(key) {
  /** Removes a key from localStorage safely. */
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}
