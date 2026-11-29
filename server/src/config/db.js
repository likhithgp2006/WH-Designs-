const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wh-designs';

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.warn(`[Database] Local/Configured MongoDB connection failed (${err.message}).`);
    console.log('[Database] Initializing in-memory MongoDB fallback for instant local development...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const inMemoryUri = mongod.getUri();
      const conn = await mongoose.connect(inMemoryUri);
      console.log(`[Database] In-Memory MongoDB Connected at: ${inMemoryUri}`);
    } catch (memErr) {
      console.error('[Database] Failed to start in-memory MongoDB fallback:', memErr);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
