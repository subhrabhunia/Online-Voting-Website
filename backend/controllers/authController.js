import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Admin from '../models/Admin.js';

// Register a new user
export const registerUser = async (req, res) => {
    try {
        const { name, username, email, password, age } = req.body;

        if (!name || !username || !email || !password || !age) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(400).json({ error: 'Username or email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            username,
            email,
            password: hashedPassword,
            age
        });

        await newUser.save();

        return res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error during registration' });
    }
};

// Login User or Admin
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Try Admin login first
        const admin = await Admin.findOne({ email });
        if (admin) {
            const isAdminMatch = await bcrypt.compare(password, admin.password);
            if (!isAdminMatch) {
                return res.status(400).json({ error: 'Invalid credentials' });
            }

            const token = jwt.sign(
                { adminId: admin._id, role: 'admin' },
                process.env.JWT_SECRET || 'yoursecretkey',
                { expiresIn: '1d' }
            );

            return res.status(200).json({
                message: 'Admin login successful',
                token,
                user: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    role: 'admin'
                }
            });
        }

        // Try User login
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const isUserMatch = await bcrypt.compare(password, user.password);
        if (!isUserMatch) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { userId: user._id, role: 'user' },
            process.env.JWT_SECRET || 'yoursecretkey',
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            message: 'User login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                username: user.username,
                age: user.age,
                hasVoted: user.hasVoted,
                role: 'user'
            }
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error during login' });
    }
};

export const logoutUser = async (req, res) => {
    try {
        // Just a confirmation since JWT is stateless
        return res.status(200).json({ message: 'Logout successful' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error during logout' });
    }
};
