const mongoose = require('mongoose');

/**
 * Connect to MongoDB with sensible production pooling and clear diagnostics.
 */
async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/new_hanuman_decorators';
  mongoose.set('strictQuery', true);
  try {
    const conn = await mongoose.connect(uri, {
      maxPoolSize: 15,
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`[DB] Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
  } catch (err) {
    console.error('[DB] Connection failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
