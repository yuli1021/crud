const User = require('../models/User');

const userController = {
  // GET /api/users - Get all users
  getAllUsers: (req, res) => {
    try {
      const users = User.findAll();
      res.status(200).json({
        success: true,
        data: users,
        count: users.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving users',
        error: error.message
      });
    }
  },

  // GET /api/users/:id - Get user by ID
  getUserById: (req, res) => {
    try {
      const { id } = req.params;
      const user = User.findById(id);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error retrieving user',
        error: error.message
      });
    }
  },

  // POST /api/users - Create new user
  createUser: (req, res) => {
    try {
      const { name, email, age } = req.body;
      
      // Basic validation
      if (!name || !email) {
        return res.status(400).json({
          success: false,
          message: 'Name and email are required'
        });
      }
      
      const newUser = User.create({ name, email, age });
      
      res.status(201).json({
        success: true,
        data: newUser,
        message: 'User created successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating user',
        error: error.message
      });
    }
  },

  // PUT /api/users/:id - Update user
  updateUser: (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      const updatedUser = User.update(id, updateData);
      
      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: updatedUser,
        message: 'User updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error updating user',
        error: error.message
      });
    }
  },

  // DELETE /api/users/:id - Delete user
  deleteUser: (req, res) => {
    try {
      const { id } = req.params;
      const deletedUser = User.delete(id);
      
      if (!deletedUser) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: deletedUser,
        message: 'User deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error deleting user',
        error: error.message
      });
    }
  }
};

module.exports = userController;