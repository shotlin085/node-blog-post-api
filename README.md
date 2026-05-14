# Node.js Blog Post API

A simple RESTful API for creating and reading blog posts, built with Node.js, Express.js, PostgreSQL (via Prisma ORM), and Redis for caching.

## 🎯 Purpose

This is a demo project to learn how Node.js backend works with:
- **Express.js** - Web framework for routing and middleware
- **PostgreSQL** - Relational database for persistent storage
- **Prisma** - Modern ORM for database operations
- **Redis** - In-memory cache for performance optimization

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **Docker Desktop** (for PostgreSQL and Redis containers)
- **npm** (comes with Node.js)

## 🚀 Quick Start

### Step 1: Start Docker Containers

First, make sure Docker Desktop is running, then execute:

```bash
./setup-docker.sh
```

This will create and start two Docker containers:
- **PostgreSQL** on port 5432
- **Redis** on port 6379

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Generate Prisma Client

```bash
npm run prisma:generate
```

### Step 4: Run Database Migrations

```bash
npm run prisma:migrate
```

When prompted for a migration name, enter: `init`

### Step 5: Start the API Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The server will start on **http://localhost:5001**

## 📡 API Endpoints

### Health Check

**GET** `/health`

Check the health status of the API and its dependencies.

**Response (200 OK - Healthy):**
```json
{
  "status": "ok",
  "app": "node-blog-post-api",
  "language": "Node.js",
  "framework": "Express.js",
  "database": {
    "type": "PostgreSQL",
    "connected": true
  },
  "cache": {
    "type": "Redis",
    "connected": true
  }
}
```

**Example:**
```bash
curl http://localhost:5001/health
```

---

### Create Blog Post

**POST** `/posts`

Create a new blog post.

**Request Body:**
```json
{
  "title": "My First Blog Post",
  "content": "This is the content of my blog post...",
  "author": "John Doe"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "title": "My First Blog Post",
  "content": "This is the content of my blog post...",
  "author": "John Doe",
  "createdAt": "2026-05-14T10:30:00.000Z",
  "updatedAt": "2026-05-14T10:30:00.000Z"
}
```

**Example:**
```bash
curl -X POST http://localhost:5001/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Blog Post",
    "content": "This is the content of my blog post...",
    "author": "John Doe"
  }'
```

---

### Get All Blog Posts

**GET** `/posts`

Retrieve all blog posts (cached for 5 minutes).

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "My First Blog Post",
    "content": "This is the content...",
    "author": "John Doe",
    "createdAt": "2026-05-14T10:30:00.000Z",
    "updatedAt": "2026-05-14T10:30:00.000Z"
  },
  {
    "id": 2,
    "title": "Another Post",
    "content": "More content...",
    "author": "Jane Smith",
    "createdAt": "2026-05-14T11:00:00.000Z",
    "updatedAt": "2026-05-14T11:00:00.000Z"
  }
]
```

**Example:**
```bash
curl http://localhost:5001/posts
```

---

### Get Single Blog Post

**GET** `/posts/:id`

Retrieve a specific blog post by ID (cached for 5 minutes).

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "My First Blog Post",
  "content": "This is the content of my blog post...",
  "author": "John Doe",
  "createdAt": "2026-05-14T10:30:00.000Z",
  "updatedAt": "2026-05-14T10:30:00.000Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Not Found",
  "message": "Post not found"
}
```

**Example:**
```bash
curl http://localhost:5001/posts/1
```

## 🗂️ Project Structure

```
node-blog-post-api/
├── src/
│   ├── config/
│   │   ├── database.js       # Prisma client initialization
│   │   └── redis.js          # Redis client initialization
│   ├── middleware/
│   │   ├── errorHandler.js   # Global error handling
│   │   └── logger.js         # Request logging
│   ├── routes/
│   │   ├── health.routes.js  # Health check routes
│   │   └── post.routes.js    # Blog post routes
│   ├── services/
│   │   ├── health.service.js # Health check logic
│   │   └── post.service.js   # Blog post business logic
│   ├── utils/
│   │   └── errors.js         # Custom error classes
│   └── app.js                # Express app setup
├── prisma/
│   └── schema.prisma         # Database schema
├── .env                      # Environment variables
├── .env.example              # Environment template
├── server.js                 # Application entry point
├── setup-docker.sh           # Docker setup script
└── package.json              # Dependencies and scripts
```

## 🔧 Environment Variables

The `.env` file contains:

```env
PORT=5001
DATABASE_URL=postgresql://postgres:password@localhost:5432/node_blog_demo
REDIS_URL=redis://localhost:6379
APP_NAME=node-blog-post-api
APP_ENV=development
```

**Note:** The API connects to **external Docker containers** for PostgreSQL and Redis. This allows you to:
- Easily switch to cloud databases (AWS RDS, Azure Database, etc.)
- Use managed Redis services (AWS ElastiCache, Redis Cloud, etc.)
- Keep the API code independent of infrastructure

## 🐳 Docker Container Management

### Start Containers
```bash
docker start node_blog_postgres node_blog_redis
```

### Stop Containers
```bash
docker stop node_blog_postgres node_blog_redis
```

### View Container Logs
```bash
docker logs node_blog_postgres
docker logs node_blog_redis
```

### Remove Containers
```bash
docker rm -f node_blog_postgres node_blog_redis
```

### Check Container Status
```bash
docker ps --filter "name=node_blog"
```

## 📦 NPM Scripts

- `npm start` - Start the server
- `npm run dev` - Start with auto-reload (nodemon)
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

## 🧪 Testing the API

### 1. Check Health
```bash
curl http://localhost:5001/health
```

### 2. Create a Post
```bash
curl -X POST http://localhost:5001/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learning Node.js",
    "content": "Node.js is a powerful JavaScript runtime...",
    "author": "Developer"
  }'
```

### 3. Get All Posts
```bash
curl http://localhost:5001/posts
```

### 4. Get Specific Post
```bash
curl http://localhost:5001/posts/1
```

### 5. Test Validation (Missing Fields)
```bash
curl -X POST http://localhost:5001/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "Only Title"}'
```

Expected response:
```json
{
  "error": "Validation Error",
  "message": "Title, content, and author are required"
}
```

## 🎓 Key Features

### 1. **Caching Strategy**
- All posts list cached for 5 minutes
- Individual posts cached for 5 minutes
- Cache automatically invalidated when new posts are created
- Graceful fallback to database if Redis is unavailable

### 2. **Error Handling**
- Validation errors return 400 status
- Not found errors return 404 status
- Server errors return 500 status
- All errors logged with stack traces

### 3. **Request Logging**
- Every request logged with timestamp, method, and path
- Helps with debugging and monitoring

### 4. **Health Monitoring**
- Real-time database connectivity check
- Real-time Redis connectivity check
- Degraded status when dependencies are unavailable

## 🔄 Switching to External Databases

To use external databases instead of Docker containers:

### For PostgreSQL (e.g., AWS RDS):
Update `.env`:
```env
DATABASE_URL=postgresql://username:password@your-rds-endpoint:5432/database_name
```

### For Redis (e.g., AWS ElastiCache):
Update `.env`:
```env
REDIS_URL=redis://your-elasticache-endpoint:6379
```

No code changes needed! The API will automatically connect to the new databases.

## 🛠️ Troubleshooting

### Docker containers not starting
- Make sure Docker Desktop is running
- Check if ports 5432 and 6379 are available
- Run `docker ps` to see running containers

### Database connection failed
- Verify PostgreSQL container is running: `docker ps`
- Check logs: `docker logs node_blog_postgres`
- Verify DATABASE_URL in `.env` file

### Redis connection failed
- Verify Redis container is running: `docker ps`
- Check logs: `docker logs node_blog_redis`
- Verify REDIS_URL in `.env` file

### Prisma errors
- Regenerate client: `npm run prisma:generate`
- Reset database: `npx prisma migrate reset`

## 📚 Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.x
- **Database**: PostgreSQL 15
- **ORM**: Prisma 5.x
- **Cache**: Redis 7
- **Container**: Docker

## 📄 License

ISC

---

**Happy Coding! 🚀**
