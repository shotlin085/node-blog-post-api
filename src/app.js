const express = require('express');
const { logger } = require('./middleware/logger');
const { errorHandler } = require('./middleware/errorHandler');
const healthRoutes = require('./routes/health.routes');
const postRoutes = require('./routes/post.routes');

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use('/health', healthRoutes);
app.use('/posts', postRoutes);

// Error handling
app.use(errorHandler);

module.exports = app;
