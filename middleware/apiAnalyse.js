const apiAnalyzer = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path}`);
    console.log(`Temps: ${duration}ms`);
    if (req.body && Object.keys(req.body).length > 0) {
      console.log('Body:', req.body);
    }
  });

  next();
};

module.exports = apiAnalyzer;