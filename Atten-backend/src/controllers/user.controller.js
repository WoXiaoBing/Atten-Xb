import User from '../models/User.js';

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select('-password'); // Exclude passwords
        res.status(200).json({  success: true, users: users });
    } catch (error) {
        next(error);
    }
};

export const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ success: true, user: user });
    } catch (error) {
        next(error);
    }  
};