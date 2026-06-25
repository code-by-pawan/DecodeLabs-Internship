import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import ActivityLog from '../models/ActivityLog.js';

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'super_secret_jwt_key_123456789_dont_share', {
    expiresIn: '7d'
  });
};

// Register User
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Server-side Validation
    const errors = {};
    if (!name || name.trim() === '') {
      errors.name = 'Name is required';
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!password || password.length < 6) {
      errors.password = 'Password must be at least 6 characters long';
    } else {
      // Basic strength check
      const hasUppercase = /[A-Z]/.test(password);
      const hasNumber = /[0-9]/.test(password);
      if (!hasUppercase || !hasNumber) {
        errors.password = 'Password must contain at least one uppercase letter and one number';
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors });
    }

    // Check duplicate email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Duplicate entry checking',
        errors: { email: 'An account with this email already exists' }
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Default Avatar (SVG placeholder)
    const initial = name.trim().charAt(0).toUpperCase();
    const avatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(initial)}&backgroundColor=4f46e5&textColor=ffffff`;

    // Create User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      avatar,
      theme: 'dark'
    });

    const token = generateToken(user._id);

    // Log Activity
    await ActivityLog.create({
      user: user._id,
      action: 'REGISTER',
      details: `User registered successfully with name: ${name}`,
      ipAddress: req.ip || 'unknown'
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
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

// Login User
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const errors = {};
    if (!email) errors.email = 'Email is required';
    if (!password) errors.password = 'Password is required';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors });
    }

    // Check User exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
        errors: { email: 'Incorrect email or password' }
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
        errors: { password: 'Incorrect email or password' }
      });
    }

    const token = generateToken(user._id);

    // Log Activity
    await ActivityLog.create({
      user: user._id,
      action: 'LOGIN',
      details: 'User logged in successfully',
      ipAddress: req.ip || 'unknown'
    });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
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
