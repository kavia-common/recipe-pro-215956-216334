//
// Simple debounce utility
//

// PUBLIC_INTERFACE
export function debounce(fn, delay = 300) {
  /** Debounces a function by the provided delay in milliseconds. */
  let timer = null;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}
