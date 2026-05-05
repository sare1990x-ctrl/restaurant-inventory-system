const express = require('express');
const router = express.Router();
const stockController = require('./controller');
const authMiddleware = require('../middlewares/auth');

// Apply authentication middleware to all routes
router.use(authMiddleware);

// POST /api/stock/movements
router.post('/movements', stockController.recordMovement);

// GET /api/stock/movements
router.get('/movements', stockController.getMovements);

module.exports = router;