import mongoose from 'mongoose';

export let isMockDb = false;

// Shared in-memory database store
export const mockCollections = {
  users: [],
  tasks: [],
  activitylogs: []
};

export async function connectDB() {
  try {
    mongoose.set('strictQuery', false);
    // Short timeout so the fallback fires quickly without blocking the server boot
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/taskmanager';
    
    console.log(`Connecting to MongoDB at: ${uri}...`);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`\x1b[32m[DB] MongoDB Connected: ${conn.connection.host}\x1b[0m`);
    isMockDb = false;
  } catch (error) {
    console.warn(`\x1b[33m[DB] Warning: Failed to connect to MongoDB: ${error.message}\x1b[0m`);
    console.warn('\x1b[35m[DB] Starting server with In-Memory Mock Database...\x1b[0m');
    isMockDb = true;
  }
}
