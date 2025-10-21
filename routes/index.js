const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'CRUD API'
  });
});

// User routes
router.use('/users', userRoutes);

module.exports = router;