const mongoose = require('mongoose');

let isConnecting = false;

const connectDB = async () => {
  // If already connected, return existing connection
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (isConnecting) {
    return;
  }

  isConnecting = true;
  const mongoURI = process.env.MONGO_URI || process.env.MONGODB_URI;

  try {
    if (mongoURI) {
      const conn = await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 3000,
      });
      console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
      isConnecting = false;
      return conn;
    }

    // If local development without explicit MONGO_URI
    if (!process.env.VERCEL) {
      try {
        const conn = await mongoose.connect('mongodb://127.0.0.1:27017/wh-designs', {
          serverSelectionTimeoutMS: 2000,
        });
        console.log(`[Database] Local MongoDB Connected: ${conn.connection.host}`);
        isConnecting = false;
        return conn;
      } catch (localErr) {
        // Fallback to in-memory server only in local environment
        try {
          const { MongoMemoryServer } = require('mongodb-memory-server');
          const mongod = await MongoMemoryServer.create();
          const inMemoryUri = mongod.getUri();
          const conn = await mongoose.connect(inMemoryUri);
          console.log(`[Database] In-Memory MongoDB Connected at: ${inMemoryUri}`);
          isConnecting = false;
          return conn;
        } catch (memErr) {
          console.warn('[Database] In-memory MongoDB not available:', memErr.message);
        }
      }
    } else {
      console.warn('[Database] Running in Vercel environment. MONGO_URI not provided or connecting...');
    }
  } catch (err) {
    console.warn(`[Database] MongoDB connection attempt warning: ${err.message}`);
  } finally {
    isConnecting = false;
  }
};

module.exports = connectDB;
