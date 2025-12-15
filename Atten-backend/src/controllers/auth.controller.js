import { generateCustomId } from '../lib/db.js';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Function to generate a token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      customId: user.customId,
    },
    process.env.JWT_SECRET,
    { expiresIn: '15d' }
  );
};

export const signUp = async (req, res, next) => {
  try {
    const { username, email, password, phonenumber, role } = req.body;

    if (!username || !password || !email || !role || !phonenumber) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!['student', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    if (username.length < 3) {
      return res.status(400).json({ message: 'Username must be at least 3 characters long' });
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const validatePhone = (phone) => {
      const number = parsePhoneNumberFromString(phone, "MY"); // MY = Malaysia
      return number ? number.isValid() : false;
    }
    
    if (!validatePhone(phonenumber)) {
      return res.status(400).json({ message: 'Invalid phone number' });
    }
    
    const existingPhonenumber = await User.findOne({ phonenumber });
    if (existingPhonenumber) {
      return res.status(400).json({ message: 'Phonenumber already exists' });
    }

    // Generate a custom ID based on the role
    const customId = generateCustomId(role);

    const user = new User({ username, email, password, phonenumber, role, customId });

    await user.save(); // password will be hashed by pre-save hook

    const token = generateToken(user);

    res.status(201).json({ 
      message: 'User registered successfully', 
      token, 
      user: { 
        id: user._id, 
        username: user.username, 
        email: user.email, 
        phonenumber: user.phonenumber,
        role: user.role, 
        customId: user.customId 
      } 
    });
  } catch (error) {
    next(error);
  }
};

export const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);

    res.status(200).json({ 
      message: 'Login successful', 
      token, 
      user: { 
        id: user._id,
        username: user.username, 
        email: user.email, 
        phonenumber: user.phonenumber,
        role: user.role, 
        customId: user.customId 
      } 
    });
  } catch (error) {
    next(error);
  }
};

export const signOut = async (req, res, next) => {
};