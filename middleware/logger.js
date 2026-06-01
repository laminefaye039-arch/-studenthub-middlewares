const logger = (req, res, next) => {
  const date = new Date().toISOString().split('T')[0];
  console.log(`[${date}] ${req.method} ${req.path}`);
  next();
};

module.exports = logger;