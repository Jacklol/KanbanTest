

// Utility functions extracted to replace lodash imports

/**
 * Checks if the value is a string.
 * @param {*} v
 * @returns {boolean}
 */
export const isString = v => typeof v === 'string';

/**
 * Checks if the value is a function.
 * @param {*} v
 * @returns {boolean}
 */
export const isFunction = v => typeof v === 'function';

/**
 * Checks if the value is a non-null object.
 * @param {*} v
 * @returns {boolean}
 */
export const isObject = v => v !== null && typeof v === 'object';

/**
 * Returns the intersection of two arrays.
 * @param {Array} a
 * @param {Array} b
 * @returns {Array}
 */
export function intersection(a, b) {
  const setB = new Set(b);
  return a.filter(x => setB.has(x));
}

/**
 * Creates a debounced function that delays invoking `fn` until after `wait` milliseconds 
 * have elapsed since the last time the debounced function was invoked.
 * @param {Function} fn
 * @param {number} [wait=100]
 * @returns {Function}
 */
export function debounce(fn, wait = 100) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), wait);
  };
}

/**
 * Creates a throttled function that only invokes `fn` at most once per every `limit` milliseconds.
 * @param {Function} fn
 * @param {number} [limit=100]
 * @returns {Function}
 */
export function throttle(fn, limit = 100) {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}