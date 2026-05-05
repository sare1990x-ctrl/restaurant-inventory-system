const stockService = require('../src/api/stock/service');
const { StockMovement, BranchItemStock, StockAlert } = require('../src/models');

// Mock the models
jest.mock('../src/models', () => ({
  StockMovement: {
    create: jest.fn(),
    sequelize: {
      transaction: jest.fn(() => ({
        commit: jest.fn(),
        rollback: jest.fn()
      }))
    }
  },
  BranchItemStock: {
    findOne: jest.fn(),
    sequelize: {
      transaction: jest.fn(() => ({
        commit: jest.fn(),
        rollback: jest.fn()
      }))
    }
  },
  StockAlert: {
    create: jest.fn()
  },
  Item: {},
  Branch: {}
}));

describe('StockService - Track Stock Movement (Happy Scenario)', () => {
  let mockTransaction;

  beforeEach(() => {
    jest.clearAllMocks();
    mockTransaction = {
      commit: jest.fn(),
      rollback: jest.fn()
    };
    BranchItemStock.sequelize.transaction.mockReturnValue(mockTransaction);
  });

  test('should successfully record a consumption stock movement and update inventory', async () => {
    // Arrange
    const movementData = {
      branch_id: 1,
      item_id: 1,
      movement_type: 'consumption',
      quantity: 2.5,
      created_by: 1,
      notes: 'Used for grilled chicken'
    };

    const mockBranchStock = {
      branch_item_stock_id: 1,
      quantity_on_hand: 10.0,
      reorder_level: 5.0,
      update: jest.fn()
    };

    const mockMovement = {
      stock_movement_id: 1,
      ...movementData,
      quantity: -2.5 // Negative for consumption
    };

    // Mock database calls
    BranchItemStock.findOne.mockResolvedValue(mockBranchStock);
    StockMovement.create.mockResolvedValue(mockMovement);
    mockBranchStock.update.mockResolvedValue();

    // Act
    const result = await stockService.recordStockMovement(movementData);

    // Assert
    expect(BranchItemStock.findOne).toHaveBeenCalledWith({
      where: { branch_id: 1, item_id: 1 }
    });

    expect(StockMovement.create).toHaveBeenCalledWith({
      branch_id: 1,
      item_id: 1,
      movement_type: 'consumption',
      quantity: -2.5,
      created_by: 1,
      notes: 'Used for grilled chicken'
    }, { transaction: mockTransaction });

    expect(mockBranchStock.update).toHaveBeenCalledWith({
      quantity_on_hand: 7.5, // 10.0 - 2.5
      updated_at: expect.any(Date)
    }, { transaction: mockTransaction });

    // Since new quantity (7.5) > reorder_level (5.0), no alert should be created
    expect(StockAlert.create).not.toHaveBeenCalled();

    expect(mockTransaction.commit).toHaveBeenCalled();
    expect(mockTransaction.rollback).not.toHaveBeenCalled();

    expect(result).toEqual({
      movement_id: 1,
      branch_id: 1,
      item_id: 1,
      movement_type: 'consumption',
      quantity: 2.5,
      new_quantity: 7.5,
      message: 'Stock movement recorded successfully'
    });
  });

  test('should create a low stock alert when quantity falls below reorder level', async () => {
    // Arrange
    const movementData = {
      branch_id: 1,
      item_id: 1,
      movement_type: 'consumption',
      quantity: 6.0,
      created_by: 1,
      notes: 'Large consumption'
    };

    const mockBranchStock = {
      branch_item_stock_id: 1,
      quantity_on_hand: 8.0,
      reorder_level: 5.0,
      update: jest.fn()
    };

    const mockMovement = {
      stock_movement_id: 2,
      ...movementData,
      quantity: -6.0
    };

    const mockAlert = {
      alert_id: 1,
      branch_id: 1,
      item_id: 1,
      alert_type: 'low_stock',
      threshold: 5.0,
      current_quantity: 2.0,
      status: 'new',
      created_by: 1
    };

    BranchItemStock.findOne.mockResolvedValue(mockBranchStock);
    StockMovement.create.mockResolvedValue(mockMovement);
    StockAlert.create.mockResolvedValue(mockAlert);

    // Act
    const result = await stockService.recordStockMovement(movementData);

    // Assert
    expect(StockAlert.create).toHaveBeenCalledWith({
      branch_id: 1,
      item_id: 1,
      alert_type: 'low_stock',
      threshold: 5.0,
      current_quantity: 2.0, // 8.0 - 6.0
      status: 'new',
      created_by: 1
    }, { transaction: mockTransaction });

    expect(result.new_quantity).toBe(2.0);
  });

  test('should handle adjustment movement type correctly', async () => {
    // Arrange
    const movementData = {
      branch_id: 1,
      item_id: 1,
      movement_type: 'adjustment',
      quantity: 3.0, // Positive adjustment
      created_by: 1,
      notes: 'Inventory correction'
    };

    const mockBranchStock = {
      branch_item_stock_id: 1,
      quantity_on_hand: 10.0,
      reorder_level: 5.0,
      update: jest.fn()
    };

    const mockMovement = {
      stock_movement_id: 3,
      ...movementData,
      quantity: 3.0 // Positive for adjustment
    };

    BranchItemStock.findOne.mockResolvedValue(mockBranchStock);
    StockMovement.create.mockResolvedValue(mockMovement);

    // Act
    const result = await stockService.recordStockMovement(movementData);

    // Assert
    expect(StockMovement.create).toHaveBeenCalledWith(
      expect.objectContaining({
        movement_type: 'adjustment',
        quantity: 3.0
      }),
      { transaction: mockTransaction }
    );

    expect(mockBranchStock.update).toHaveBeenCalledWith({
      quantity_on_hand: 13.0, // 10.0 + 3.0
      updated_at: expect.any(Date)
    }, { transaction: mockTransaction });

    expect(result.new_quantity).toBe(13.0);
  });

  test('should retrieve stock movements with proper filtering', async () => {
    // Arrange
    const mockMovements = [
      {
        stock_movement_id: 1,
        branch_id: 1,
        item_id: 1,
        movement_type: 'consumption',
        quantity: -2.5,
        movement_date: new Date(),
        Item: { name: 'Chicken', code: 'CHK001' },
        Branch: { name: 'Main Branch' }
      }
    ];

    StockMovement.findAll = jest.fn().mockResolvedValue(mockMovements);

    // Act
    const result = await stockService.getStockMovements(1, 1, 10);

    // Assert
    expect(StockMovement.findAll).toHaveBeenCalledWith({
      where: { branch_id: 1, item_id: 1 },
      include: [
        { model: expect.any(Object), attributes: ['name', 'code'] },
        { model: expect.any(Object), attributes: ['name'] }
      ],
      order: [['movement_date', 'DESC']],
      limit: 10
    });

    expect(result).toEqual(mockMovements);
  });
});