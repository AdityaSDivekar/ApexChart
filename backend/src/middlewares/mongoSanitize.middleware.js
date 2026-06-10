/**
 * Custom MongoDB Sanitization Middleware
 * Recursively removes keys starting with '$' or containing '.' to prevent NoSQL query injection.
 * Fully compatible with Express 5's read-only query getter behavior.
 */

const hasMongoOperator = (key) => key.startsWith('$') || key.includes('.');

const sanitize = (value) => {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      if (typeof value[i] === 'object' && value[i] !== null) {
        sanitize(value[i]);
      }
    }
  } else if (typeof value === 'object' && value !== null) {
    for (const key in value) {
      if (hasMongoOperator(key)) {
        delete value[key];
      } else if (typeof value[key] === 'object' && value[key] !== null) {
        sanitize(value[key]);
      }
    }
  }
  return value;
};

const mongoSanitizeMiddleware = (req, res, next) => {
  if (req.body) {
    sanitize(req.body);
  }

  // Safely redefine read-only req.query and req.params in Express 5
  if (req.query) {
    try {
      const cleanQuery = sanitize(JSON.parse(JSON.stringify(req.query)));
      Object.defineProperty(req, 'query', {
        value: cleanQuery,
        writable: true,
        configurable: true,
        enumerable: true
      });
    } catch (err) {
      console.warn('Failed to sanitize req.query:', err.message);
    }
  }

  if (req.params) {
    try {
      const cleanParams = sanitize(JSON.parse(JSON.stringify(req.params)));
      Object.defineProperty(req, 'params', {
        value: cleanParams,
        writable: true,
        configurable: true,
        enumerable: true
      });
    } catch (err) {
      console.warn('Failed to sanitize req.params:', err.message);
    }
  }

  next();
};

module.exports = mongoSanitizeMiddleware;
