module.exports = (sequelize, DataTypes) => {
  const Branch = sequelize.define('Branch', {
    branch_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    address: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true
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
    tableName: 'branches',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  Branch.associate = (models) => {
    Branch.hasMany(models.User, { foreignKey: 'branch_id' });
    Branch.hasMany(models.BranchItemStock, { foreignKey: 'branch_id' });
    Branch.hasMany(models.PurchaseOrder, { foreignKey: 'branch_id' });
    Branch.hasMany(models.StockMovement, { foreignKey: 'branch_id' });
    Branch.hasMany(models.StockAlert, { foreignKey: 'branch_id' });
    Branch.hasMany(models.DailyReport, { foreignKey: 'branch_id' });
  };

  return Branch;
};