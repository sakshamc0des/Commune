import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

export const authenticateUser = async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]; // Get token from Authorization header

    if (!token) {
        return res.status(401).json({ message: 'No token provided, authorization denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify token
        req.user = await User.findById(decoded.id); // Populate req.user with user data

        if (!req.user) {
            return res.status(401).json({ message: 'User not found, authorization denied' });
        }

        next(); // Proceed to the next middleware or route handler
    } catch (error) {
        console.error('Authentication error:', error);
        res.status(401).json({ message: 'Token is not valid' });
    }
};

export const optionalAuthenticateUser = async (req, res, next) => {
    const authorization = req.headers.authorization;
    if (!authorization) {
        return next();
    }

    const token = authorization.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Token is not valid' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        if (!req.user) {
            return res.status(401).json({ message: 'User not found, authorization denied' });
        }
        return next();
    } catch (error) {
        console.error('Optional authentication error:', error);
        return res.status(401).json({ message: 'Token is not valid' });
    }
};

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Forbidden: insufficient role' });
  }
  next();
};
