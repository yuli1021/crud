const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Import middleware
const logger = require('../middleware/logger');
const { errorHandler, notFoundHandler } = require('../middleware/errorHandler');

// Import routes
const apiRoutes = require('../routes/index');

// Global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Basic welcome route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to CRUD API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      users: '/api/users'
    }
  });
});

// API routes
app.use('/api', apiRoutes);

// Error handling middleware (must be after routes)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server only if not in test environment
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`🌐 API available at http://localhost:${PORT}`);
    console.log(`📋 Health check: http://localhost:${PORT}/api/health`);
    console.log(`👥 Users endpoint: http://localhost:${PORT}/api/users`);
  });
}

module.exports = app;
