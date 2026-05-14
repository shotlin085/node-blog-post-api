require('dotenv').config();
const app = require('./src/app');
const { initDatabase, closeDatabase } = require('./src/config/database');
const { initRedis, closeRedis } = require('./src/config/redis');

const PORT = process.env.PORT || 5001;

async function startServer() {
  try {
    // Initialize connections
    await initDatabase();
    await initRedis();

    // Start server
    const server = app.listen(PORT, () => {
      console.log(`\n🚀 Server running on port ${PORT}`);
      console.log(`📍 Health check: http://localhost:${PORT}/health`);
      console.log(`📝 API endpoint: http://localhost:${PORT}/posts\n`);
    });

    // Graceful shutdown
    process.on('SIGTERM', async () => {
      console.log('\n⏳ SIGTERM received, shutting down gracefully...');
      server.close(async () => {
        await closeDatabase();
        await closeRedis();
        console.log('✓ Server closed');
        process.exit(0);
      });
    });

    process.on('SIGINT', async () => {
      console.log('\n⏳ SIGINT received, shutting down gracefully...');
      server.close(async () => {
        await closeDatabase();
        await closeRedis();
        console.log('✓ Server closed');
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
