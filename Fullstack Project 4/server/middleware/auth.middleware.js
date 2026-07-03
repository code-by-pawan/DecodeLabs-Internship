const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// Protect Routes middleware
const protect = async (req, res, next) => {
  let token;

  // Check for JWT token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Decode/Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'aura_tasks_jwt_secret_key_production_ready_123');

      // Get user from token payload (exclude password)
      const user = await User.findById(decoded.id);

      if (!user) {
        return res.status(401).json({
          success: false,
          error: 'Not authorized: User no longer exists',
        });
      }

      req.user = user;
      return next();
    } catch (err) {
      console.error('JWT Verification Error:', err.message);
      return res.status(401).json({
        success: false,
        error: 'Not authorized: Token verification failed',
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized: No token provided',
    });
  }
};

// Role authorization middleware
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: `Forbidden: User role '${req.user ? req.user.role : 'guest'}' is not authorized to access this route`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
