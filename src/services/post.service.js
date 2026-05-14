const { prisma } = require('../config/database');
const { getRedisClient } = require('../config/redis');
const { ValidationError, NotFoundError } = require('../utils/errors');

const CACHE_TTL = 300; // 5 minutes

class PostService {
  async createPost(data) {
    // Validate input
    if (!data.title || !data.content || !data.author) {
      throw new ValidationError('Title, content, and author are required');
    }

    if (typeof data.title !== 'string' || data.title.trim() === '') {
      throw new ValidationError('Title must be a non-empty string');
    }

    if (typeof data.content !== 'string' || data.content.trim() === '') {
      throw new ValidationError('Content must be a non-empty string');
    }

    if (typeof data.author !== 'string' || data.author.trim() === '') {
      throw new ValidationError('Author must be a non-empty string');
    }

    // Create post in database
    const post = await prisma.post.create({
      data: {
        title: data.title.trim(),
        content: data.content.trim(),
        author: data.author.trim()
      }
    });

    // Invalidate all posts cache
    try {
      const redis = getRedisClient();
      if (redis && redis.isOpen) {
        await redis.del('posts:all');
      }
    } catch (error) {
      console.error('Cache invalidation failed:', error.message);
    }

    return post;
  }

  async getAllPosts() {
    const cacheKey = 'posts:all';

    // Try to get from cache
    try {
      const redis = getRedisClient();
      if (redis && redis.isOpen) {
        const cached = await redis.get(cacheKey);
        if (cached) {
          console.log('Cache hit: posts:all');
          return JSON.parse(cached);
        }
      }
    } catch (error) {
      console.error('Cache read failed:', error.message);
    }

    // Get from database
    console.log('Cache miss: posts:all - fetching from database');
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' }
    });

    // Store in cache
    try {
      const redis = getRedisClient();
      if (redis && redis.isOpen) {
        await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(posts));
      }
    } catch (error) {
      console.error('Cache write failed:', error.message);
    }

    return posts;
  }

  async getPostById(id) {
    // Validate ID
    const postId = parseInt(id);
    if (isNaN(postId) || postId <= 0) {
      throw new ValidationError('Invalid post ID');
    }

    const cacheKey = `post:${postId}`;

    // Try to get from cache
    try {
      const redis = getRedisClient();
      if (redis && redis.isOpen) {
        const cached = await redis.get(cacheKey);
        if (cached) {
          console.log(`Cache hit: post:${postId}`);
          return JSON.parse(cached);
        }
      }
    } catch (error) {
      console.error('Cache read failed:', error.message);
    }

    // Get from database
    console.log(`Cache miss: post:${postId} - fetching from database`);
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      throw new NotFoundError('Post not found');
    }

    // Store in cache
    try {
      const redis = getRedisClient();
      if (redis && redis.isOpen) {
        await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(post));
      }
    } catch (error) {
      console.error('Cache write failed:', error.message);
    }

    return post;
  }
}

module.exports = new PostService();
