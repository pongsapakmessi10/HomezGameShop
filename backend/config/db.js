import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI not set');

  await mongoose.connect(uri, {
    dbName: process.env.MONGO_DB_NAME || 'game_keys_db',
  });
  console.log('MongoDB connected');
};
