const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Branch, Role } = require('../models');

class AuthController {
  async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }

      // Find user by email
      const user = await User.findOne({
        where: { email },
        include: [
          { model: Branch, as: 'Branch' },
          { model: Role, as: 'Role' }
        ]
      });

      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password_hash);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Check if user is active
      if (!user.is_active) {
        return res.status(401).json({ message: 'Account is inactive' });
      }

      // Generate JWT token
      const token = jwt.sign(
        {
          user_id: user.user_id,
          email: user.email,
          role: user.Role.role_name,
          branch_id: user.branch_id
        },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '24h' }
      );

      res.json({
        token,
        user: {
          user_id: user.user_id,
          name: user.name,
          email: user.email,
          role: user.Role.role_name,
          branch_id: user.branch_id
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async logout(req, res) {
    // For JWT, logout is handled client-side by removing the token
    // In a production app, you might want to implement token blacklisting
    res.json({ message: 'Logged out successfully' });
  }
}

module.exports = new AuthController();