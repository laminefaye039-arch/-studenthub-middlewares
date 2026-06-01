const express = require('express');
const logger = require('./middleware/logger');
const isAdmin = require('./middleware/admin');
const checkToken = require('./middleware/token');
const rateLimiter = require('./middleware/limiteur');
const apiAnalyzer = require('./middleware/apiAnalyse');

const app = express();
app.use(express.json());

app.use(logger);

app.use(rateLimiter);

app.use(apiAnalyzer);

app.get('/courses', (req, res) => {
  res.send('Liste des cours');
});

app.get('/admin', isAdmin, (req, res) => {
  res.send('Bienvenue Admin');
});

app.get('/profile', checkToken, (req, res) => {
  res.send('Profil de l\'étudiant');
});

app.get('/dashboard', checkToken, isAdmin, (req, res) => {
  res.send('Dashboard sécurisé');
});

app.listen(3000, () => {
  console.log('StudentHub démarré sur http://localhost:3000');
});