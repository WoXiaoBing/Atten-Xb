import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Database connected ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1); // Exit process with failure
  }
};

// Simple custom ID generator based on role
// For example: A-1733043982000 or S-1733043982000
export const generateCustomId = (role) => {
  const prefix = role === 'admin' ? 'A' : 'S';
  return `${prefix}-${Date.now()}`;
};