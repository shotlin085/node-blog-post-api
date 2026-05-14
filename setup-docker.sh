#!/bin/bash

echo "🐳 Setting up Docker containers for Node.js Blog API..."
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

# Remove existing containers if they exist
echo "🧹 Cleaning up existing containers..."
docker rm -f node_blog_postgres 2>/dev/null
docker rm -f node_blog_redis 2>/dev/null

# Create PostgreSQL container
echo "📦 Creating PostgreSQL container..."
docker run -d \
  --name node_blog_postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=node_blog_demo \
  -p 5432:5432 \
  postgres:15-alpine

# Create Redis container
echo "📦 Creating Redis container..."
docker run -d \
  --name node_blog_redis \
  -p 6379:6379 \
  redis:7-alpine

# Wait for containers to be ready
echo ""
echo "⏳ Waiting for containers to be ready..."
sleep 5

# Check PostgreSQL
echo "🔍 Checking PostgreSQL..."
docker exec node_blog_postgres pg_isready -U postgres

# Check Redis
echo "🔍 Checking Redis..."
docker exec node_blog_redis redis-cli ping

echo ""
echo "✅ Docker containers are ready!"
echo ""
echo "📊 Container Status:"
docker ps --filter "name=node_blog" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
echo ""
echo "🔗 Connection Details:"
echo "   PostgreSQL: postgresql://postgres:password@localhost:5432/node_blog_demo"
echo "   Redis: redis://localhost:6379"
echo ""
echo "📝 Useful Commands:"
echo "   Stop containers:  docker stop node_blog_postgres node_blog_redis"
echo "   Start containers: docker start node_blog_postgres node_blog_redis"
echo "   Remove containers: docker rm -f node_blog_postgres node_blog_redis"
echo "   View logs: docker logs node_blog_postgres"
echo ""
