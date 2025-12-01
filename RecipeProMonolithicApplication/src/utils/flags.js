//
// Feature flags parser and safe defaults
//

// PUBLIC_INTERFACE
export function getFeatureFlags() {
  /** Parses REACT_APP_FEATURE_FLAGS from env if present; returns safe defaults. */
  const raw =
    (typeof process !== 'undefined' &&
      process.env &&
      process.env.REACT_APP_FEATURE_FLAGS) ||
    '';
  const defaults = {
    enableNotes: true,
    enableCollections: true,
    enableNutrition: true,
    enableAnalytics: false,
    enableEmail: false,
  };
  if (!raw) return defaults;
  try {
    const parsed = JSON.parse(raw);
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

// PUBLIC_INTERFACE
export function analytics() {
  /** No-op analytics stub; prevents runtime errors. */
  return {
    track: () => {},
    identify: () => {},
    page: () => {},
  };
}

// PUBLIC_INTERFACE
export function emailClient() {
  /** No-op email client stub; prevents runtime errors. */
  return {
    send: async () => ({ ok: true }),
  };
}
