import mongoose from 'mongoose';

let connectionPromise = null;

export const connectDatabase = () => {
  if (connectionPromise) return connectionPromise;

  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI or MONGODB_URI is required');

  connectionPromise = mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  return connectionPromise;
};

export const isDatabaseConnected = () => mongoose.connection.readyState === 1;
