import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Protect routes - require authentication
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    // Check for token in cookies
    else if (req.cookies.token) {
      token = req.cookies.token;
    }

    // Make sure token exists
    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'Not authorized to access this route',
      });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from token
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({
          status: 'error',
          message: 'User not found',
        });
      }

      if (!req.user.isActive) {
        return res.status(401).json({
          status: 'error',
          message: 'User account is inactive',
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        status: 'error',
        message: 'Token is not valid',
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Server error in authentication',
    });
  }
};

/**
 * Require specific role
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    const userRoles = req.user.organizations.map(org => org.role);
    const hasRole = roles.some(role => userRoles.includes(role));

    if (!hasRole) {
      return res.status(403).json({
        status: 'error',
        message: 'User role is not authorized to access this route',
      });
    }

    next();
  };
};

/**
 * Require leader role
 */
export const requireLeader = (req, res, next) => {
  if (!req.user.isLeader()) {
    return res.status(403).json({
      status: 'error',
      message: 'Access denied. Leader role required.',
    });
  }
  next();
};

/**
 * Require admin role
 */
export const requireAdmin = (req, res, next) => {
  const hasAdminRole = req.user.organizations.some(org => org.role === 'Administrator');
  
  if (!hasAdminRole) {
    return res.status(403).json({
      status: 'error',
      message: 'Access denied. Administrator role required.',
    });
  }
  next();
};

/**
 * Check if user belongs to organization
 */
export const checkOrganization = (req, res, next) => {
  const organizationParam = req.params.organization || req.body.organization;
  
  if (!organizationParam) {
    return next();
  }

  const belongsToOrg = req.user.organizations.some(
    org => org.name === organizationParam
  );

  if (!belongsToOrg) {
    return res.status(403).json({
      status: 'error',
      message: 'You do not belong to this organization',
    });
  }

  next();
};
