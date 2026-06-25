import bcrypt from 'bcrypt';
import User from '../models/User.js';
import ActivityLog from '../models/ActivityLog.js';

// Get current user profile
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        theme: user.theme
      }
    });
  } catch (error) {
    next(error);
  }
};

// Update user profile (including password change)
export const updateProfile = async (req, res, next) => {
  try {
    const { name, avatar, theme, oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const updateData = {};
    const errors = {};

    // Handle standard field updates
    if (name !== undefined) {
      if (name.trim() === '') {
        errors.name = 'Name cannot be empty';
      } else {
        updateData.name = name.trim();
      }
    }

    if (avatar !== undefined) {
      updateData.avatar = avatar;
    }

    if (theme !== undefined) {
      if (theme !== 'light' && theme !== 'dark') {
        errors.theme = 'Theme must be either "light" or "dark"';
      } else {
        updateData.theme = theme;
      }
    }

    // Handle password update if provided
    if (newPassword) {
      if (!oldPassword) {
        errors.oldPassword = 'Old password is required to change password';
      } else {
        // Compare with current password
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
          errors.oldPassword = 'Old password does not match';
        }
      }

      if (newPassword.length < 6) {
        errors.newPassword = 'New password must be at least 6 characters';
      } else {
        const hasUppercase = /[A-Z]/.test(newPassword);
        const hasNumber = /[0-9]/.test(newPassword);
        if (!hasUppercase || !hasNumber) {
          errors.newPassword = 'Password must contain at least one uppercase letter and one number';
        }
      }

      if (Object.keys(errors).length === 0) {
        const salt = await bcrypt.genSalt(10);
        updateData.password = await bcrypt.hash(newPassword, salt);
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: 'Profile update failed', errors });
    }

    const updatedUser = await User.findByIdAndUpdate(req.user.id, updateData, { new: true });

    // Log Activity
    await ActivityLog.create({
      user: req.user.id,
      action: 'UPDATE_PROFILE',
      details: newPassword ? 'Updated profile details and updated password' : 'Updated profile details',
      ipAddress: req.ip || 'unknown'
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
        theme: updatedUser.theme
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get current user activity logs
export const getActivityLogs = async (req, res, next) => {
  try {
    const logs = await ActivityLog.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50); // limit to 50 logs for display

    res.status(200).json({
      success: true,
      count: logs.length,
      logs
    });
  } catch (error) {
    next(error);
  }
};
