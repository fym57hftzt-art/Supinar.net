'use strict';

// Limitador en memoria (ventana fija) por clave (IP).
function createRateLimiter({ windowMs, limit }) {
  const hits = new Map();
  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }, Math.max(windowMs, 1000));
  sweep.unref();

  return {
    take(key) {
      const now = Date.now();
      let e = hits.get(key);
      if (!e || e.resetAt <= now) { e = { count: 0, resetAt: now + windowMs }; hits.set(key, e); }
      e.count += 1;
      return {
        allowed: e.count <= limit,
        limit,
        remaining: Math.max(0, limit - e.count),
        retryAfterSec: Math.ceil((e.resetAt - now) / 1000)
      };
    },
    stop() { clearInterval(sweep); }
  };
}

module.exports = { createRateLimiter };
