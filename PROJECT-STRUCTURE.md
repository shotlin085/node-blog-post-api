# Node.js Blog Post API - Project Structure

## 📁 Complete Project Structure

```
node-blog-post-api/
│
├── src/                          # Source code directory
│   ├── config/                   # Configuration files
│   │   ├── database.js          # Prisma client initialization
│   │   └── redis.js             # Redis client initialization
│   │
│   ├── middleware/               # Express middleware
│   │   ├── errorHandler.js      # Global error handling
│   │   └── logger.js            # Request logging
│   │
│   ├── routes/                   # API route handlers
│   │   ├── health.routes.js     # Health check endpoint
│   │   └── post.routes.js       # Blog post endpoints
│   │
│   ├── services/                 # Business logic layer
│   │   ├── health.service.js    # Health check logic
│   │   └── post.service.js      # Blog post operations & caching
│   │
│   ├── utils/                    # Utility functions
│   │   └── errors.js            # Custom error classes
│   │
│   └── app.js                    # Express app configuration
│
├── prisma/                       # Prisma ORM files
│   ├── migrations/              # Database migration history
│   │   └── 20260514084504_init/ # Initial migration
│   │       └── migration.sql    # SQL migration file
│   └── schema.prisma            # Database schema definition
│
├── node_modules/                 # Dependencies (auto-generated)
│
├── server.js                     # Application entry point
├── package.json                  # Project dependencies & scripts
├── package-lock.json            # Locked dependency versions
│
├── .env                         # Environment variables (DO NOT COMMIT)
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
│
├── setup-docker.sh              # Docker container setup script
├── README.md                    # Complete documentation
├── TEST-RESULTS.md              # Test results & examples
└── PROJECT-STRUCTURE.md         # This file
```

## 📂 Directory Descriptions

### `/src` - Source Code
All application code organized by responsibility:

- **`config/`** - Database and cache client initialization
- **`middleware/`** - Express middleware for logging and error handling
- **`routes/`** - HTTP route definitions and handlers
- **`services/`** - Business logic and data operations
- **`utils/`** - Helper functions and custom classes
- **`app.js`** - Express application setup and configuration

### `/prisma` - Database Management
Prisma ORM files for database operations:

- **`schema.prisma`** - Database schema definition
- **`migrations/`** - Version-controlled database changes

### Root Files

| File | Purpose |
|------|---------|
| `server.js` | Application entry point, starts the server |
| `package.json` | Dependencies, scripts, and project metadata |
| `.env` | Environment variables (database URLs, ports, etc.) |
| `.env.example` | Template for environment variables |
| `.gitignore` | Files to exclude from version control |
| `setup-docker.sh` | Script to create PostgreSQL and Redis containers |
| `README.md` | Complete setup and usage documentation |
| `TEST-RESULTS.md` | Test results and API examples |

## 🔄 Data Flow

```
HTTP Request
    ↓
server.js (Entry Point)
    ↓
app.js (Express Setup)
    ↓
middleware/logger.js (Log Request)
    ↓
routes/*.routes.js (Route Handler)
    ↓
services/*.service.js (Business Logic)
    ↓
    ├─→ config/redis.js (Cache Check)
    │       ↓
    │   Cache Hit? → Return Cached Data
    │       ↓
    │   Cache Miss ↓
    │
    └─→ config/database.js (Prisma Client)
            ↓
        PostgreSQL Database
            ↓
        Store in Redis Cache
            ↓
        Return Response
            ↓
middleware/errorHandler.js (If Error)
    ↓
HTTP Response
```

## 🗄️ Database Schema

### Post Table (`posts`)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | Integer | Primary Key, Auto-increment | Unique post identifier |
| `title` | String | Required | Blog post title |
| `content` | Text | Required | Blog post content |
| `author` | String | Required | Author name |
| `createdAt` | DateTime | Auto-generated | Creation timestamp |
| `updatedAt` | DateTime | Auto-updated | Last update timestamp |

## 🔌 External Dependencies

### Production Dependencies
- **express** (5.2.1) - Web framework
- **@prisma/client** (5.20.0) - Database ORM
- **redis** (5.12.1) - Cache client
- **dotenv** (17.4.2) - Environment variable loader

### Development Dependencies
- **prisma** (5.20.0) - Database toolkit
- **nodemon** (3.1.14) - Auto-reload during development

## 🐳 Docker Containers

The API connects to external Docker containers:

| Container | Image | Port | Purpose |
|-----------|-------|------|---------|
| `grocery_postgres` | postgres:16-alpine | 5432 | PostgreSQL database |
| `project_shotops-redis-1` | redis:7-alpine | 6379 | Redis cache |

**Note**: These containers run independently. The Node.js API runs on your local machine and connects to them.

## 🚀 Running the Application

### Start the Server
```bash
cd node-blog-post-api
npm start
```

### Development Mode (Auto-reload)
```bash
npm run dev
```

### Database Operations
```bash
# Generate Prisma client
npm run prisma:generate

# Create migration
npm run prisma:migrate

# Open database GUI
npm run prisma:studio
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Check system health |
| POST | `/posts` | Create a blog post |
| GET | `/posts` | Get all posts (cached) |
| GET | `/posts/:id` | Get specific post (cached) |

## 🔐 Environment Variables

Required variables in `.env`:

```env
PORT=5001                                    # Server port
DATABASE_URL=postgresql://...               # PostgreSQL connection
REDIS_URL=redis://localhost:6379           # Redis connection
APP_NAME=node-blog-post-api                # Application name
APP_ENV=development                         # Environment
```

## 📦 File Sizes

| Component | Approximate Size |
|-----------|------------------|
| Source code (`src/`) | ~5 KB |
| Dependencies (`node_modules/`) | ~50 MB |
| Database schema | ~1 KB |
| Documentation | ~50 KB |

## 🔄 Switching to Cloud

To use cloud databases, update `.env`:

```env
# AWS RDS
DATABASE_URL=postgresql://user:pass@rds-endpoint.amazonaws.com:5432/dbname

# AWS ElastiCache
REDIS_URL=redis://elasticache-endpoint.cache.amazonaws.com:6379
```

No code changes needed!

## 📝 Key Features

✅ **Layered Architecture** - Separation of concerns (routes, services, config)  
✅ **Caching Strategy** - Redis cache with 5-minute TTL  
✅ **Error Handling** - Custom error classes with proper HTTP status codes  
✅ **Request Logging** - All requests logged with timestamps  
✅ **Database Migrations** - Version-controlled schema changes  
✅ **Environment Config** - Easy configuration via `.env` file  
✅ **External Databases** - API independent of infrastructure  

## 🎯 Next Steps

1. Add more endpoints (UPDATE, DELETE)
2. Implement authentication (JWT)
3. Add pagination for large datasets
4. Write unit and integration tests
5. Deploy to cloud (AWS, Heroku, Vercel)
6. Add monitoring and logging (Winston, Sentry)

---

**All files are now organized in the `node-blog-post-api/` folder!**
