const { Branch } = require('../models');

class BranchesController {
  async getAllBranches(req, res) {
    try {
      // Check if user has permission (owner role)
      if (req.user.role !== 'owner') {
        return res.status(403).json({ message: 'Access denied. Owner role required.' });
      }

      const branches = await Branch.findAll({
        where: { is_active: true },
        attributes: ['branch_id', 'name', 'address', 'phone', 'is_active']
      });

      res.json(branches);
    } catch (error) {
      console.error('Get branches error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getBranchById(req, res) {
    try {
      // Check if user has permission (owner role)
      if (req.user.role !== 'owner') {
        return res.status(403).json({ message: 'Access denied. Owner role required.' });
      }

      const { branch_id } = req.params;

      const branch = await Branch.findByPk(branch_id, {
        attributes: ['branch_id', 'name', 'address', 'phone', 'is_active']
      });

      if (!branch) {
        return res.status(404).json({ message: 'Branch not found' });
      }

      res.json(branch);
    } catch (error) {
      console.error('Get branch error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async createBranch(req, res) {
    try {
      // Check if user has permission (owner role)
      if (req.user.role !== 'owner') {
        return res.status(403).json({ message: 'Access denied. Owner role required.' });
      }

      const { name, address, phone, is_active = true } = req.body;

      // Validate required fields
      if (!name) {
        return res.status(400).json({ message: 'Branch name is required' });
      }

      const newBranch = await Branch.create({
        name,
        address,
        phone,
        is_active
      });

      res.status(201).json({
        branch_id: newBranch.branch_id,
        name: newBranch.name,
        address: newBranch.address,
        phone: newBranch.phone,
        is_active: newBranch.is_active
      });
    } catch (error) {
      console.error('Create branch error:', error);
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({ message: 'Validation error', errors: error.errors });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = new BranchesController();