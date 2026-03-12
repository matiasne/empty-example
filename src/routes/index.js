const express = require('express');

const router = express.Router();

// Example API route
router.get('/hello', (req, res) => {
  res.json({
    message: 'Hello from Projecto Vacio API!',
    timestamp: new Date().toISOString(),
  });
});

// Example POST route
router.post('/echo', (req, res) => {
  res.json({
    message: 'Echo endpoint',
    data: req.body,
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
