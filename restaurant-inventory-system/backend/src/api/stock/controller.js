const stockService = require('./service');

class StockController {
  async recordMovement(req, res) {
    try {
      const { branch_id, item_id, movement_type, quantity, notes } = req.body;
      const created_by = req.user.user_id;

      // Use user's branch if not specified
      const movementBranchId = branch_id || req.user.branch_id;

      const result = await stockService.recordStockMovement({
        branch_id: movementBranchId,
        item_id,
        movement_type,
        quantity: parseFloat(quantity),
        created_by,
        notes
      });

      res.status(201).json(result);
    } catch (error) {
      console.error('Record movement error:', error);
      if (error.message.includes('Missing required fields') ||
          error.message.includes('Quantity must be greater than zero') ||
          error.message.includes('Insufficient stock') ||
          error.message.includes('not found in branch inventory')) {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getMovements(req, res) {
    try {
      const { branch_id, item_id, limit } = req.query;
      const userBranchId = req.user.branch_id;

      // Use user's branch if not specified, or check permission
      const queryBranchId = branch_id || userBranchId;

      // If user is not owner and trying to access different branch, deny
      if (req.user.role !== 'owner' && queryBranchId !== userBranchId) {
        return res.status(403).json({ message: 'Access denied' });
      }

      const movements = await stockService.getStockMovements(
        queryBranchId,
        item_id ? parseInt(item_id) : null,
        limit ? parseInt(limit) : 50
      );

      res.json(movements);
    } catch (error) {
      console.error('Get movements error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new StockController();