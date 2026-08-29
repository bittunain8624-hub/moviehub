/* Database connection helper.
 * Connects to MONGODB_URI when provided, otherwise spins up an in-memory
 * MongoDB server (via mongodb-memory-server) so the app runs with zero setup. */
const mongoose = require('mongoose');

// Fail fast instead of buffering queries forever when the DB is unreachable.
mongoose.set('bufferCommands', false);

function isConnected() {
  return mongoose.connection.readyState === 1;
}

async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log('[db] Connected to MongoDB at provided MONGODB_URI');
      return;
    } catch (err) {
      console.warn('[db] Could not connect to MONGODB_URI:', err.message);
    }
  }

  if (process.env.USE_MEMORY_DB === 'false') {
    console.warn('[db] No database connection. Set MONGODB_URI or allow the in-memory fallback.');
    return;
  }

  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mem = await MongoMemoryServer.create();
    await mongoose.connect(mem.getUri());
    console.log('[db] Connected to in-memory MongoDB (ephemeral, for local dev/testing)');
  } catch (err) {
    console.warn('[db] In-memory MongoDB unavailable:', err.message);
    console.warn('[db] App is running but database features are disabled.');
  }
}

module.exports = connectDB;
module.exports.isConnected = isConnected;
