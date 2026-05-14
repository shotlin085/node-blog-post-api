const express = require('express');
const { checkHealth } = require('../services/health.service');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const health = await checkHealth();
    res.status(200).json(health);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
