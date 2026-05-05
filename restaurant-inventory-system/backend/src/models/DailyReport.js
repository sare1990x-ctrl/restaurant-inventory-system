module.exports = (sequelize, DataTypes) => {
  const DailyReport = sequelize.define('DailyReport', {
    report_id: {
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
    report_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    generated_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'user_id'
      }
    },
    total_received: {
      type: DataTypes.DECIMAL(18, 4),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    total_consumed: {
      type: DataTypes.DECIMAL(18, 4),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    total_adjustments: {
      type: DataTypes.DECIMAL(18, 4),
      allowNull: false,
      defaultValue: 0
    },
    low_stock_count: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'daily_reports',
    timestamps: false,
    createdAt: 'created_at'
  });

  DailyReport.associate = (models) => {
    DailyReport.belongsTo(models.Branch, { foreignKey: 'branch_id' });
    DailyReport.belongsTo(models.User, { foreignKey: 'generated_by' });
  };

  return DailyReport;
};