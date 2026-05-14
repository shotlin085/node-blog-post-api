const express = require('express');
const postService = require('../services/post.service');

const router = express.Router();

// Create blog post
router.post('/', async (req, res, next) => {
  try {
    const { title, content, author } = req.body;
    const post = await postService.createPost({ title, content, author });
    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
});

// Get all posts
router.get('/', async (req, res, next) => {
  try {
    const posts = await postService.getAllPosts();
    res.status(200).json(posts);
  } catch (error) {
    next(error);
  }
});

// Get single post by ID
router.get('/:id', async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);
    res.status(200).json(post);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
