import mongoose from 'mongoose';
import env from './env.js';

export const connectDB = async () => {
  try {
    const isProduction = env.NODE_ENV === 'production';

    const mongooseOptions = {
      autoIndex: !isProduction, // Disable autoIndex in production for performance
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      retryReads: true,
    };

    // Mongoose Event Listeners for graceful reconnection & error handling
    mongoose.connection.on('connected', () => {
      console.log('🟢 MongoDB connection established successfully');
    });

    mongoose.connection.on('error', (err) => {
      console.error('🔴 MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB connection lost. Attempting to reconnect...');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('🟢 MongoDB connection restored');
    });

    const conn = await mongoose.connect(env.MONGO_URI, mongooseOptions);
    console.log(`🚀 Database Connected: ${conn.connection.host} / ${conn.connection.name}`);
    return true;
  } catch (error) {
    console.error(`⚠️ MongoDB unavailable: ${error.message}`);
    return false;
  }
};

export const getDBStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
};

export default connectDB;
