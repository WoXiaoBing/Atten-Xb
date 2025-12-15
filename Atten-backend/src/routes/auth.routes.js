import express from 'express';

import { signIn, signUp, signOut } from '../controllers/auth.controller.js';

const router = express.Router();

// Register route
router.post('/register', signUp);

// Login route
router.post('/login', signIn);

// Logout route
router.post('/logout', signOut);

export default router;