const redis = require('redis');

let client;

async function initRedis() {
  client = redis.createClient({
    url: process.env.REDIS_URL
  });

  client.on('error', (err) => {
    console.error('Redis error:', err.message);
  });

  try {
    await client.connect();
    console.log('✓ Redis connected');
  } catch (error) {
    console.error('✗ Redis connection failed:', error.message);
  }
}

async function closeRedis() {
  if (client && client.isOpen) {
    await client.quit();
  }
}

function getRedisClient() {
  return client;
}

module.exports = { getRedisClient, initRedis, closeRedis };
