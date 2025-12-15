import express from 'express';

import auth from '../middleware/auth.middleware.js';
import { getAllUsers, getUserById } from '../controllers/user.controller.js';

const router = express.Router();

// Get all users
router.get('/', auth('admin'), getAllUsers);

// Get user by ID
router.get('/:id', auth(), getUserById);

export default router;