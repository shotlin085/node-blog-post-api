const { prisma } = require('../config/database');
const { getRedisClient } = require('../config/redis');

async function checkHealth() {
  const health = {
    status: 'ok',
    app: process.env.APP_NAME || 'node-blog-post-api',
    language: 'Node.js',
    framework: 'Express.js',
    database: { type: 'PostgreSQL', connected: false },
    cache: { type: 'Redis', connected: false }
  };

  // Check database connection
  try {
    await prisma.$queryRaw`SELECT 1`;
    health.database.connected = true;
  } catch (error) {
    health.status = 'degraded';
    health.database.message = 'Database not connected';
  }

  // Check Redis connection
  try {
    const redis = getRedisClient();
    if (redis && redis.isOpen) {
      await redis.ping();
      health.cache.connected = true;
    } else {
      throw new Error('Redis client not initialized');
    }
  } catch (error) {
    health.status = 'degraded';
    health.cache.message = 'Redis not connected';
  }

  return health;
}

module.exports = { checkHealth };
