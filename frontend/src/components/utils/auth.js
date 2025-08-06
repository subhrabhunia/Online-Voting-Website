import jwt from 'jsonwebtoken';

// Middleware to verify JWT token and protect routes
export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    // Token format: "Bearer <token>"
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Access denied. Token missing.' });
    }

    try {
        const secret = process.env.JWT_SECRET || 'defaultsecret';
        const decoded = jwt.verify(token, secret);
        req.user = decoded; // Save decoded user info to req.user
        next();
    } catch (err) {
        return res.status(403).json({ message: 'Invalid or expired token.' });
    }
};
