const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function initDatabase() {
  try {
    await prisma.$connect();
    console.log('✓ Database connected');
  } catch (error) {
    console.error('✗ Database connection failed:', error.message);
  }
}

async function closeDatabase() {
  await prisma.$disconnect();
}

module.exports = { prisma, initDatabase, closeDatabase };
