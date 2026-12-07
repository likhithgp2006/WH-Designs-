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

  const isServerless = Boolean(
    process.env.VERCEL || process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME
  );

  // Skip MongoDB in serverless/Supabase mode unless a remote MONGO_URI is explicitly provided
  if (isServerless && (!mongoURI || mongoURI.includes('127.0.0.1') || mongoURI.includes('localhost'))) {
    isConnecting = false;
    return null;
  }

  try {
    if (mongoURI && !mongoURI.includes('127.0.0.1')) {
      const conn = await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 3000,
      });
      console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
      isConnecting = false;
      return conn;
    }

    // Local development optional MongoDB
    if (!isServerless && process.env.NODE_ENV !== 'production') {
      try {
        const conn = await mongoose.connect('mongodb://127.0.0.1:27017/wh-designs', {
          serverSelectionTimeoutMS: 1500,
        });
        console.log(`[Database] Local MongoDB Connected: ${conn.connection.host}`);
        isConnecting = false;
        return conn;
      } catch (localErr) {
        if (process.env.USE_IN_MEMORY_MONGO === 'true') {
          try {
            const memPkg = 'mongodb-memory-server';
            const { MongoMemoryServer } = require(memPkg);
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
      }
    }
  } catch (err) {
    console.warn(`[Database] MongoDB connection attempt warning: ${err.message}`);
  } finally {
    isConnecting = false;
  }
};

module.exports = connectDB;
