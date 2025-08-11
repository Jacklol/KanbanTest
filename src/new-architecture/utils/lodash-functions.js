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
 * Returns the intersection of two arrays, using deep equality.
 * @param {Array} a
 * @param {Array} b
 * @returns {Array}
 */
export function intersection(a, b) {
  const result = [];
  for (const itemA of a) {
    if (b.some(itemB => isEqual(itemA, itemB))) {
      result.push(itemA);
    }
  }
  return result;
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
  return function (...args) {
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
  let timeoutId;

  function throttled(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      timeoutId = setTimeout(() => (inThrottle = false), limit);
    }
  }

  throttled.cancel = () => {
    clearTimeout(timeoutId);
    inThrottle = false;
  };

  return throttled;
}

/**
 * Performs a deep equality check between two values.
 * @param {*} a
 * @param {*} b
 * @returns {boolean}
 */
export function isEqual(a, b) {
  if (a === b) {
    return true;
  }

  if (a == null || b == null) {
    return a === b;
  }

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return false;
    }
    for (let i = 0; i < a.length; i++) {
      if (!isEqual(a[i], b[i])) {
        return false;
      }
    }
    return true;
  }

  if (isObject(a) && isObject(b)) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) {
      return false;
    }
    for (let key of keysA) {
      if (!b.hasOwnProperty(key) || !isEqual(a[key], b[key])) {
        return false;
      }
    }
    return true;
  }

  return false;
}
