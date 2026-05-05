const { StockMovement, BranchItemStock, Item, Branch, StockAlert } = require('../models');
const { Op } = require('sequelize');

class StockService {
  async recordStockMovement(movementData) {
    const { branch_id, item_id, movement_type, quantity, created_by, notes } = movementData;

    // Validate input
    if (!branch_id || !item_id || !movement_type || quantity === undefined || !created_by) {
      throw new Error('Missing required fields');
    }

    if (quantity <= 0) {
      throw new Error('Quantity must be greater than zero');
    }

    // Check if item exists in branch stock
    const branchStock = await BranchItemStock.findOne({
      where: { branch_id, item_id }
    });

    if (!branchStock) {
      throw new Error('Item not found in branch inventory');
    }

    // For consumption movements, check if quantity doesn't exceed available stock
    if (['consumption', 'waste', 'damage'].includes(movement_type.toLowerCase())) {
      if (quantity > branchStock.quantity_on_hand) {
        throw new Error(`Insufficient stock. Available: ${branchStock.quantity_on_hand}`);
      }
    }

    // Start transaction
    const transaction = await BranchItemStock.sequelize.transaction();

    try {
      // Record the stock movement
      const movement = await StockMovement.create({
        branch_id,
        item_id,
        movement_type,
        quantity: movement_type.toLowerCase() === 'adjustment' ? quantity : -quantity, // Negative for reductions
        created_by,
        notes
      }, { transaction });

      // Update branch stock quantity
      let newQuantity;
      if (movement_type.toLowerCase() === 'adjustment') {
        newQuantity = branchStock.quantity_on_hand + quantity;
      } else {
        newQuantity = branchStock.quantity_on_hand - quantity;
      }

      await branchStock.update({
        quantity_on_hand: newQuantity,
        updated_at: new Date()
      }, { transaction });

      // Check if stock falls below reorder level and create alert
      if (newQuantity <= branchStock.reorder_level && newQuantity > 0) {
        await StockAlert.create({
          branch_id,
          item_id,
          alert_type: 'low_stock',
          threshold: branchStock.reorder_level,
          current_quantity: newQuantity,
          status: 'new',
          created_by
        }, { transaction });
      }

      await transaction.commit();

      return {
        movement_id: movement.stock_movement_id,
        branch_id,
        item_id,
        movement_type,
        quantity: Math.abs(quantity),
        new_quantity: newQuantity,
        message: 'Stock movement recorded successfully'
      };
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getStockMovements(branch_id, item_id = null, limit = 50) {
    const whereClause = { branch_id };
    if (item_id) {
      whereClause.item_id = item_id;
    }

    const movements = await StockMovement.findAll({
      where: whereClause,
      include: [
        { model: Item, attributes: ['name', 'code'] },
        { model: Branch, attributes: ['name'] }
      ],
      order: [['movement_date', 'DESC']],
      limit
    });

    return movements;
  }
}

module.exports = new StockService();