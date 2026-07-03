const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateUser } = require('../controllers/user.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Route to get all users - Admin only
router.get('/', protect, authorize('admin'), getUsers);

// Route for specific user actions (get profile, update profile)
router.get('/:id', protect, getUserById);
router.put('/:id', protect, updateUser);

module.exports = router;
