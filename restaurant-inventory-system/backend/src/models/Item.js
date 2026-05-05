module.exports = (sequelize, DataTypes) => {
  const Item = sequelize.define('Item', {
    item_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: true,
      unique: true
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'item_categories',
        key: 'category_id'
      }
    },
    unit_of_measure: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    default_reorder_level: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    default_reorder_quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'items',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  Item.associate = (models) => {
    Item.belongsTo(models.Category, { foreignKey: 'category_id' });
    Item.hasMany(models.BranchItemStock, { foreignKey: 'item_id' });
    Item.hasMany(models.SupplierItem, { foreignKey: 'item_id' });
    Item.hasMany(models.PurchaseOrderItem, { foreignKey: 'item_id' });
    Item.hasMany(models.StockMovement, { foreignKey: 'item_id' });
    Item.hasMany(models.StockAlert, { foreignKey: 'item_id' });
  };

  return Item;
};