const express = require('express');
const router = express.Router();
const branchesController = require('./controller');
const authMiddleware = require('../middlewares/auth');

// Apply authentication middleware to all routes
router.use(authMiddleware);

// GET /api/branches
router.get('/', branchesController.getAllBranches);

// GET /api/branches/:branch_id
router.get('/:branch_id', branchesController.getBranchById);

// POST /api/branches
router.post('/', branchesController.createBranch);

module.exports = router;