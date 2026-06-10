const activeRequests = new Set();

/**
 * Middleware to block duplicate concurrent requests from the same IP
 * while an identical request is currently in-progress.
 */
const concurrencyLock = (req, res, next) => {
  // Only lock mutation requests (POST, PUT, DELETE)
  if (['POST', 'PUT', 'DELETE'].includes(req.method)) {
    // Generate a unique key based on IP, path, and request body
    const requestKey = `${req.ip}:${req.method}:${req.originalUrl}:${JSON.stringify(req.body)}`;

    if (activeRequests.has(requestKey)) {
      return res.status(429).json({
        message: 'A duplicate request is already in progress. Please wait.'
      });
    }

    // Set lock
    activeRequests.add(requestKey);

    // Release lock on finish or close
    const releaseLock = () => {
      activeRequests.delete(requestKey);
    };

    res.on('finish', releaseLock);
    res.on('close', releaseLock);
  }

  next();
};

module.exports = concurrencyLock;
