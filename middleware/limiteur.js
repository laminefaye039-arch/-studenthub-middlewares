let requestCount = 0;
const MAX_REQUESTS = 5;

const rateLimiter = (req, res, next) => {
  requestCount++;

  if (requestCount > MAX_REQUESTS) {
    res.status(429).json({ message: 'Trop de requêtes' });
  } else {
    next();
  }
};

module.exports = rateLimiter;