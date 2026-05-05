module.exports = (sequelize, DataTypes) => {
  const BranchItemStock = sequelize.define('BranchItemStock', {
    branch_item_stock_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    branch_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'branches',
        key: 'branch_id'
      }
    },
    item_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'items',
        key: 'item_id'
      }
    },
    quantity_on_hand: {
      type: DataTypes.DECIMAL(15, 3),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    reorder_level: {
      type: DataTypes.DECIMAL(15, 3),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    reorder_quantity: {
      type: DataTypes.DECIMAL(15, 3),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    last_counted_at: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'branch_item_stocks',
    timestamps: false,
    updatedAt: 'updated_at'
  });

  BranchItemStock.associate = (models) => {
    BranchItemStock.belongsTo(models.Branch, { foreignKey: 'branch_id' });
    BranchItemStock.belongsTo(models.Item, { foreignKey: 'item_id' });
  };

  return BranchItemStock;
};